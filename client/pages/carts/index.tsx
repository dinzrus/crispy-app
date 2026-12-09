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
import { RecordDeleteDialog } from '#components/record-delete-dialog';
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

import { ExportButton } from '../expenses/export-button.js';
import { formatDay } from '../expenses/format.js';
import { CART_STATUSES, cartLabel, type Cart, type CartList } from './types.js';

const PAGE_SIZES = [10, 20, 50] as const;
const SORTABLE = ['code', 'name'] as const;
const DEFAULT_SORT: ColumnSort = { id: 'code', desc: false };

function isStatus(
  value: string | null,
): value is (typeof CART_STATUSES)[number] {
  return CART_STATUSES.some((status) => status === value);
}

export default function CartsPage(): ReactElement {
  const { t } = useTranslation();
  const { locale } = useLocale();
  const location = useLocation();
  const viewPermission = useCan({
    resource: { type: 'composite', id: 'carts.records' },
    action: 'view',
  });
  const createPermission = useCan({
    resource: { type: 'composite', id: 'carts.records' },
    action: 'create',
  });
  const searchRef = useRef<HTMLInputElement>(null);

  const { searchParams, search, text, inputProps, updateParams, clear } =
    useUrlSearch({ resetParams: ['page', 'pageSize'] });
  const statusParam = searchParams.get('status');
  const status = isStatus(statusParam) ? statusParam : undefined;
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

  const hasFilters = text.trim() !== '' || status !== undefined;
  function clearFilters(): void {
    clear((params) => {
      params.delete('status');
    });
    searchRef.current?.focus();
  }

  const { active } = useListLocation();
  const remote = new URLSearchParams({
    page: String(page),
    pageSize: String(pageSize),
    orderBy,
    ...(search ? { q: search } : {}),
    ...(status ? { status } : {}),
  });
  const requestPath = `carts?${remote}`;
  const request = useListData<CartList>(requestPath, {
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
    { data: response, error, isPending: loading && !hasCurrentResponse },
    response?.meta.total ?? 0,
    hasFilters,
  );
  const reload = request.reload;

  const [deletion, setDeletion] = useState<{
    readonly open: boolean;
    readonly cart: Cart | null;
  }>({ open: false, cart: null });
  const requestDelete = useCallback(
    (cart: Cart) => {
      setDeletion({ open: true, cart });
    },
    [setDeletion],
  );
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

  const columns = useMemo<ColumnDef<Cart>[]>(
    () => [
      {
        accessorKey: 'code',
        enableHiding: false,
        header: ({ column }) => (
          <DataTableColumnHeader
            column={column}
            title={t('carts.fields.code')}
          />
        ),
        cell: ({ row }) => (
          <span className='font-mono font-medium'>{row.original.code}</span>
        ),
      },
      {
        accessorKey: 'name',
        header: ({ column }) => (
          <DataTableColumnHeader
            column={column}
            title={t('carts.fields.name')}
          />
        ),
        cell: ({ row }) => row.original.name,
      },
      {
        accessorKey: 'owner',
        enableSorting: false,
        header: t('carts.fields.owner'),
        cell: ({ row }) =>
          row.original.owner ?? (
            <span className='text-muted-foreground'>—</span>
          ),
      },
      {
        accessorKey: 'driver',
        enableSorting: false,
        header: t('carts.fields.driver'),
        cell: ({ row }) =>
          row.original.driver ?? (
            <span className='text-muted-foreground'>—</span>
          ),
      },
      {
        accessorKey: 'status',
        enableSorting: false,
        header: t('carts.fields.status'),
        cell: ({ row }) => t(`carts.statuses.${row.original.status}`),
      },
      {
        accessorKey: 'startedOn',
        enableSorting: false,
        header: t('carts.fields.startedOn'),
        cell: ({ row }) =>
          row.original.startedOn ? (
            formatDay(row.original.startedOn, locale)
          ) : (
            <span className='text-muted-foreground'>—</span>
          ),
      },
      {
        id: 'actions',
        enableHiding: false,
        header: () => <span className='sr-only'>{t('carts.actions')}</span>,
        cell: ({ row }) => (
          <RowActions
            label={t('carts.actionsFor', { label: cartLabel(row.original) })}
            actions={[
              {
                key: 'edit',
                label: t('carts.editAction'),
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
                label: t('carts.deleteAction'),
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
      {t('carts.createAction')}
    </Button>
  );

  const statusItems = [
    { value: 'all', label: t('carts.allStatuses') },
    ...CART_STATUSES.map((value) => ({
      value,
      label: t(`carts.statuses.${value}`),
    })),
  ];

  const filters = (
    <DataTableFilter label={t('carts.filterStatus')}>
      <Select
        items={statusItems}
        value={status ?? 'all'}
        onValueChange={(value) =>
          updateParams((next) => {
            if (!value || value === 'all') next.delete('status');
            else next.set('status', value);
            next.delete('page');
          })
        }
      >
        <SelectTrigger aria-label={t('carts.filterStatus')} className='w-full'>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {statusItems.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </DataTableFilter>
  );

  return (
    <PageContainer>
      <PageHeader
        title={t('carts.title')}
        description={t('carts.description')}
        actions={canCreate ? createAction : undefined}
      />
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
              aria-label={t('carts.search')}
              placeholder={t('carts.search')}
              {...inputProps}
            />
          }
          toolbar={() => (
            <ExportButton
              path='/api/carts/export'
              label={t('carts.exportAction')}
              query={{
                q: search || undefined,
                status,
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
          filterCount={status ? 1 : 0}
          summary={
            response ? (
              <span>
                {t('carts.countLabel', { count: response.meta.total })}
              </span>
            ) : null
          }
          getColumnLabel={(column) => t(`carts.fields.${column.id}`)}
          sortableColumns={SORTABLE}
          emptyMessage={hasFilters ? t('carts.noResults') : t('carts.empty')}
          emptyAction={
            hasFilters ? undefined : canCreate ? createAction : undefined
          }
          renderCard={(row, card) => (
            <div className='flex items-start gap-3 rounded-lg border p-4'>
              <div className='flex min-w-0 flex-1 flex-col gap-1'>
                <span className='font-medium break-words'>
                  {cartLabel(row.original)}
                </span>
                <span className='text-sm text-muted-foreground'>
                  {t(`carts.statuses.${row.original.status}`)}
                  {row.original.driver
                    ? ` · ${row.original.driver}`
                    : row.original.owner
                      ? ` · ${row.original.owner}`
                      : ''}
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
        path='carts'
        record={deletion.cart}
        copy={{
          copy: 'carts',
          label: deletion.cart ? cartLabel(deletion.cart) : '',
        }}
        onDeleted={() => {
          setDeletion({ open: false, cart: deletion.cart });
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
export interface CartsOutletContext {
  readonly reload: () => void;
}
