import { listStateShowsData, resolveListState } from '@nocobase/app-client';
import { useCan } from '@nocobase/app-plugin-authorization/client';
import { useLocale, useTranslation } from '@nocobase/i18n/client';
import type { ColumnDef, ColumnSort } from '@tanstack/react-table';
import { Link, Outlet, useLocation } from 'react-router';
import { PlusIcon } from 'lucide-react';
import {
  type ReactElement,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import {
  DataTable,
  DataTableColumnHeader,
  DataTableFilter,
} from '#components/data-table';
import { PageContainer } from '#components/page-container';
import { PageHeader } from '#components/page-header';
import { RowActions } from '#components/row-actions';
import { Button } from '#components/ui/button';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#components/ui/select';
import { useListData } from '#hooks/use-list-data';
import { useListLocation } from '#hooks/use-list-location';
import {
  readTableUrlState,
  useTableUrlState,
} from '#hooks/use-table-url-state';
import { useUrlSearch } from '#hooks/use-url-search';

import { DateRangePicker } from '#components/date-range-picker';
import { RecordDeleteDialog } from '#components/record-delete-dialog';
import { ExportButton } from './export-button.js';
import { EXPENSE_CATEGORIES, type Expense, type ExpenseList } from './types.js';
import { formatAmount, formatDay } from './format.js';

const PAGE_SIZES = [10, 20, 50] as const;
const SORTABLE = ['spentOn', 'amount', 'title'] as const;
const DEFAULT_SORT: ColumnSort = { id: 'spentOn', desc: true };

function isCategory(
  value: string | null,
): value is (typeof EXPENSE_CATEGORIES)[number] {
  return EXPENSE_CATEGORIES.some((category) => category === value);
}

/** A `YYYY-MM-DD` day from the URL, ignoring anything malformed rather than sending it on. */
function readDay(value: string | null): string | undefined {
  return value !== null && /^\d{4}-\d{2}-\d{2}$/u.test(value)
    ? value
    : undefined;
}

export default function ExpensesPage(): ReactElement {
  const { t } = useTranslation();
  const { locale } = useLocale();
  const location = useLocation();
  const viewPermission = useCan({
    resource: { type: 'composite', id: 'expenses.records' },
    action: 'view',
  });
  const createPermission = useCan({
    resource: { type: 'composite', id: 'expenses.records' },
    action: 'create',
  });
  const searchRef = useRef<HTMLInputElement>(null);

  const { searchParams, search, text, inputProps, updateParams, clear } =
    useUrlSearch({ resetParams: ['page', 'pageSize'] });
  const categoryParam = searchParams.get('category');
  const category = isCategory(categoryParam) ? categoryParam : undefined;
  const from = readDay(searchParams.get('from'));
  const to = readDay(searchParams.get('to'));
  const dateRange = { from, to };
  const hasDateFilter = from !== undefined || to !== undefined;
  const parsed = readTableUrlState(searchParams, {
    defaultPageSize: PAGE_SIZES[0],
    pageSizeOptions: PAGE_SIZES,
    sortColumns: SORTABLE,
    sortFormat: 'orderBy',
    defaultSorting: [DEFAULT_SORT],
  });
  const page = parsed.paginationState.pageIndex + 1;
  const pageSize = parsed.paginationState.pageSize;
  const orderBy = parsed.sortingState
    .map((sort) => `${sort.id}${sort.desc ? ' desc' : ''}`)
    .join(',');

  const hasFilters =
    text.trim() !== '' || category !== undefined || hasDateFilter;
  function clearFilters(): void {
    clear((params) => {
      params.delete('category');
      params.delete('from');
      params.delete('to');
    });
    searchRef.current?.focus();
  }

  const { active } = useListLocation();
  const remote = new URLSearchParams({
    page: String(page),
    pageSize: String(pageSize),
    orderBy,
    ...(search ? { q: search } : {}),
    ...(category ? { category } : {}),
    ...(from ? { from } : {}),
    ...(to ? { to } : {}),
  });
  const requestPath = `expenses?${remote}`;
  const request = useListData<ExpenseList>(requestPath, {
    active,
    keepPreviousData: true,
  });
  const hasCurrentResponse = request.path === requestPath;
  const response = hasCurrentResponse ? request.data : undefined;
  const loading = request.loading;
  const tableState = useTableUrlState({
    active,
    revision: request.revision,
    defaultPageSize: PAGE_SIZES[0],
    pageSizeOptions: PAGE_SIZES,
    sortColumns: SORTABLE,
    sortFormat: 'orderBy',
    defaultSorting: [DEFAULT_SORT],
    rowCount:
      hasCurrentResponse && !loading && !request.error
        ? response?.meta.total
        : undefined,
  });
  const error = tableState.error ?? request.error;
  const rows = response?.data ?? [];
  const listState = resolveListState(
    {
      data: response,
      error,
      isPending: loading && !hasCurrentResponse,
    },
    response?.meta.total ?? 0,
    hasFilters,
  );
  const reload = request.reload;

  const [deletion, setDeletion] = useState<{
    readonly open: boolean;
    readonly expense: Expense | null;
  }>({ open: false, expense: null });
  const requestDelete = useCallback(
    (expense: Expense) => {
      setDeletion({ open: true, expense });
    },
    [setDeletion],
  );
  const returnTargetRef = useRef<HTMLDivElement>(null);
  const focusSearchAfterReloadRef = useRef(false);
  useEffect(() => {
    if (loading || !focusSearchAfterReloadRef.current) return;
    focusSearchAfterReloadRef.current = false;
    searchRef.current?.focus();
  }, [loading]);

  const outletContext = useMemo(() => ({ reload }), [reload]);
  const canCreate =
    createPermission.can &&
    !createPermission.isPending &&
    !error &&
    listStateShowsData(listState);

  const columns = useMemo<ColumnDef<Expense>[]>(
    () => [
      {
        accessorKey: 'spentOn',
        enableHiding: false,
        header: ({ column }) => (
          <DataTableColumnHeader
            column={column}
            title={t('expenses.fields.spentOn')}
          />
        ),
        cell: ({ row }) => (
          <span className='whitespace-nowrap text-muted-foreground'>
            {formatDay(row.original.spentOn, locale)}
          </span>
        ),
      },
      {
        accessorKey: 'title',
        enableHiding: false,
        header: ({ column }) => (
          <DataTableColumnHeader
            column={column}
            title={t('expenses.fields.title')}
          />
        ),
        // No detail route: the row's menu edits the record, so the title is text rather than a link to nowhere.
        cell: ({ row }) => (
          <span
            className='block max-w-64 truncate font-medium'
            title={row.original.title}
          >
            {row.original.title}
          </span>
        ),
      },
      {
        accessorKey: 'category',
        header: t('expenses.fields.category'),
        cell: ({ row }) => t(`expenses.categories.${row.original.category}`),
      },
      {
        accessorKey: 'invoiceNumber',
        // Not sortable: the endpoint orders by date, amount or title.
        enableSorting: false,
        header: t('expenses.fields.invoiceNumber'),
        cell: ({ row }) =>
          row.original.invoiceNumber ? (
            <span className='block max-w-40 truncate font-mono text-xs'>
              {row.original.invoiceNumber}
            </span>
          ) : (
            <span className='text-muted-foreground'>—</span>
          ),
      },
      {
        accessorKey: 'vendor',
        header: t('expenses.fields.vendor'),
        cell: ({ row }) =>
          row.original.vendor ?? (
            <span className='text-muted-foreground'>—</span>
          ),
      },
      {
        accessorKey: 'amount',
        header: ({ column }) => (
          <DataTableColumnHeader
            column={column}
            title={t('expenses.fields.amount')}
          />
        ),
        cell: ({ row }) => (
          <span className='block text-right font-medium tabular-nums whitespace-nowrap'>
            {formatAmount(row.original.amount, locale)}
          </span>
        ),
      },
      {
        id: 'actions',
        enableHiding: false,
        header: () => <span className='sr-only'>{t('expenses.actions')}</span>,
        cell: ({ row }) => (
          <RowActions
            label={t('expenses.actionsFor', { title: row.original.title })}
            actions={[
              {
                key: 'edit',
                label: t('expenses.editAction'),
                render: (
                  <Link
                    to={{
                      pathname: `edit/${encodeURIComponent(row.original.id)}`,
                      search: location.search,
                    }}
                  />
                ),
              },
              {
                key: 'delete',
                label: t('expenses.deleteAction'),
                destructive: true,
                onClick: () => requestDelete(row.original),
              },
            ]}
          />
        ),
      },
    ],
    [t, locale, location.search, requestDelete],
  );

  const createAction = (
    <Button
      render={<Link to={{ pathname: 'new', search: location.search }} />}
      nativeButton={false}
    >
      <PlusIcon aria-hidden='true' data-icon='inline-start' />
      {t('expenses.createAction')}
    </Button>
  );

  const categoryItems = [
    { value: 'all', label: t('expenses.allCategories') },
    ...EXPENSE_CATEGORIES.map((value) => ({
      value,
      label: t(`expenses.categories.${value}`),
    })),
  ];

  const filters = (
    <>
      <DataTableFilter label={t('expenses.filterCategory')}>
        <Select
          items={categoryItems}
          value={category ?? 'all'}
          onValueChange={(value) =>
            updateParams((next) => {
              if (!value || value === 'all') next.delete('category');
              else next.set('category', value);
              next.delete('page');
            })
          }
        >
          <SelectTrigger
            aria-label={t('expenses.filterCategory')}
            className='w-full'
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {categoryItems.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </DataTableFilter>
      <DataTableFilter label={t('expenses.filterDate')}>
        <DateRangePicker
          value={dateRange}
          placeholder={t('expenses.dateRange.any')}
          onChange={(range) =>
            updateParams((next) => {
              if (range.from) next.set('from', range.from);
              else next.delete('from');
              if (range.to) next.set('to', range.to);
              else next.delete('to');
              next.delete('page');
            })
          }
        />
      </DataTableFilter>
    </>
  );

  const summary = response ? (
    <span className='flex flex-wrap items-center gap-x-3 gap-y-1'>
      <span>{t('expenses.countLabel', { count: response.meta.total })}</span>
      <span className='font-medium text-foreground'>
        {t('expenses.totalLabel')}:{' '}
        <span className='tabular-nums'>
          {formatAmount(response.meta.amountTotal, locale)}
        </span>
      </span>
    </span>
  ) : null;

  const emptyAction = canCreate ? createAction : undefined;

  return (
    <PageContainer>
      <div
        ref={returnTargetRef}
        tabIndex={-1}
        role='region'
        aria-label={t('expenses.title')}
      >
        <PageHeader
          title={t('expenses.title')}
          description={t('expenses.description')}
          actions={canCreate ? createAction : undefined}
        />
      </div>
      {viewPermission.can === false && !viewPermission.isPending ? null : (
        <DataTable
          columns={columns}
          data={rows}
          manualPagination
          manualSorting
          rowCount={response?.meta.total ?? 0}
          paginationState={tableState.paginationState}
          onPaginationChange={tableState.onPaginationChange}
          sortingState={tableState.sortingState}
          onSortingChange={tableState.onSortingChange}
          pageSizeOptions={PAGE_SIZES}
          getRowId={(row) => row.id}
          // No bulk actions: a selection count would offer nothing to do with it.
          showSelectedCount={false}
          loading={active && loading}
          loadingIdentity={requestPath}
          listState={listState}
          onRetry={reload}
          onClearFilters={hasFilters ? clearFilters : undefined}
          filtered={hasFilters}
          search={
            <input
              ref={searchRef}
              type='search'
              className='h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50'
              aria-label={t('expenses.search')}
              placeholder={t('expenses.search')}
              {...inputProps}
            />
          }
          toolbar={() => (
            <ExportButton
              query={{
                q: search || undefined,
                category,
                from,
                to,
                sort: parsed.sortingState[0]?.id,
                order: parsed.sortingState[0]
                  ? parsed.sortingState[0].desc
                    ? 'desc'
                    : 'asc'
                  : undefined,
              }}
              disabled={Boolean(error) || listState === 'loading'}
            />
          )}
          filters={filters}
          filterCount={(category ? 1 : 0) + (hasDateFilter ? 1 : 0)}
          summary={summary}
          getColumnLabel={(column) => t(`expenses.fields.${column.id}`)}
          sortableColumns={SORTABLE}
          emptyMessage={
            hasFilters ? t('expenses.noResults') : t('expenses.empty')
          }
          emptyAction={hasFilters ? undefined : emptyAction}
          renderCard={(row, card) => (
            <div className='flex items-start gap-3 rounded-lg border p-4'>
              <div className='flex min-w-0 flex-1 flex-col gap-1'>
                <span className='font-medium break-words'>
                  {row.original.title}
                </span>
                <span className='text-sm text-muted-foreground'>
                  {formatDay(row.original.spentOn, locale)} ·{' '}
                  {t(`expenses.categories.${row.original.category}`)}
                  {row.original.vendor ? ` · ${row.original.vendor}` : ''}
                </span>
                {row.original.invoiceNumber ? (
                  <span className='font-mono text-xs text-muted-foreground'>
                    {t('expenses.fields.invoiceNumber')}:{' '}
                    {row.original.invoiceNumber}
                  </span>
                ) : null}
                <span className='font-medium tabular-nums'>
                  {formatAmount(row.original.amount, locale)}
                </span>
              </div>
              {card.actions}
            </div>
          )}
        />
      )}
      <RecordDeleteDialog
        open={deletion.open}
        onOpenChange={(open) =>
          setDeletion((current) => ({ ...current, open }))
        }
        path='expenses'
        record={deletion.expense}
        copy={{ copy: 'expenses', label: deletion.expense?.title ?? '' }}
        onDeleted={() => {
          setDeletion({ open: false, expense: deletion.expense });
          focusSearchAfterReloadRef.current = true;
          reload();
        }}
        onUncertain={() => {
          focusSearchAfterReloadRef.current = true;
          reload();
        }}
      />
      <Outlet context={outletContext} />
    </PageContainer>
  );
}

/** The list's outlet context: a child dialog refreshes the rows after a write. */
export interface ExpensesOutletContext {
  readonly reload: () => void;
}
