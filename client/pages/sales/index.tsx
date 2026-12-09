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

import { DateRangePicker } from '#components/date-range-picker';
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
import { formatAmount, formatDay } from '../expenses/format.js';
import { cartOptionLabel, useCarts } from '../carts/use-carts.js';
import {
  SALES_PAYMENT_METHODS,
  saleLabel,
  type Sale,
  type SaleList,
} from './types.js';

const PAGE_SIZES = [10, 20, 50] as const;
const SORTABLE = ['soldOn', 'amount'] as const;
const DEFAULT_SORT: ColumnSort = { id: 'soldOn', desc: true };

function isPaymentMethod(
  value: string | null,
): value is (typeof SALES_PAYMENT_METHODS)[number] {
  return SALES_PAYMENT_METHODS.some((method) => method === value);
}

/** A `YYYY-MM-DD` day from the URL, ignoring anything malformed rather than sending it on. */
function readDay(value: string | null): string | undefined {
  return value !== null && /^\d{4}-\d{2}-\d{2}$/u.test(value)
    ? value
    : undefined;
}

export default function SalesPage(): ReactElement {
  const { t } = useTranslation();
  const { locale } = useLocale();
  const location = useLocation();
  const viewPermission = useCan({
    resource: { type: 'composite', id: 'sales.records' },
    action: 'view',
  });
  const createPermission = useCan({
    resource: { type: 'composite', id: 'sales.records' },
    action: 'create',
  });
  const searchRef = useRef<HTMLInputElement>(null);

  const { searchParams, search, text, inputProps, updateParams, clear } =
    useUrlSearch({ resetParams: ['page', 'pageSize'] });
  const cartId = searchParams.get('cartId') ?? undefined;
  const methodParam = searchParams.get('paymentMethod');
  const paymentMethod = isPaymentMethod(methodParam) ? methodParam : undefined;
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
    text.trim() !== '' ||
    cartId !== undefined ||
    paymentMethod !== undefined ||
    hasDateFilter;
  function clearFilters(): void {
    clear((params) => {
      params.delete('cartId');
      params.delete('paymentMethod');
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
    ...(cartId ? { cartId } : {}),
    ...(paymentMethod ? { paymentMethod } : {}),
    ...(from ? { from } : {}),
    ...(to ? { to } : {}),
  });
  const requestPath = `sales?${remote}`;
  const request = useListData<SaleList>(requestPath, {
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
    readonly sale: Sale | null;
  }>({ open: false, sale: null });
  const requestDelete = useCallback(
    (sale: Sale) => {
      setDeletion({ open: true, sale });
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

  const carts = useCarts();
  const cartById = useMemo(
    () => new Map(carts.carts.map((cart) => [cart.id, cart])),
    [carts.carts],
  );
  const cartText = useCallback(
    (sale: Pick<Sale, 'cartId' | 'cartCode' | 'cartName'>): string => {
      if (sale.cartCode) return `${sale.cartCode} · ${sale.cartName ?? ''}`;
      const known = cartById.get(sale.cartId);
      if (known) return cartOptionLabel(known);
      return sale.cartName ?? '—';
    },
    [cartById],
  );

  const columns = useMemo<ColumnDef<Sale>[]>(
    () => [
      {
        accessorKey: 'soldOn',
        enableHiding: false,
        header: ({ column }) => (
          <DataTableColumnHeader
            column={column}
            title={t('sales.fields.soldOn')}
          />
        ),
        cell: ({ row }) => (
          <span className='whitespace-nowrap text-muted-foreground'>
            {formatDay(row.original.soldOn, locale)}
          </span>
        ),
      },
      {
        accessorKey: 'cartCode',
        enableSorting: false,
        header: t('sales.fields.cart'),
        cell: ({ row }) => (
          <span className='whitespace-nowrap'>{cartText(row.original)}</span>
        ),
      },
      {
        accessorKey: 'paymentMethod',
        enableSorting: false,
        header: t('sales.fields.paymentMethod'),
        cell: ({ row }) =>
          t(`sales.paymentMethods.${row.original.paymentMethod}`),
      },
      {
        accessorKey: 'reference',
        enableSorting: false,
        header: t('sales.fields.reference'),
        cell: ({ row }) =>
          row.original.reference ? (
            <span className='block max-w-40 truncate font-mono text-xs'>
              {row.original.reference}
            </span>
          ) : (
            <span className='text-muted-foreground'>—</span>
          ),
      },
      {
        accessorKey: 'amount',
        header: ({ column }) => (
          <DataTableColumnHeader
            column={column}
            title={t('sales.fields.amount')}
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
        header: () => <span className='sr-only'>{t('sales.actions')}</span>,
        cell: ({ row }) => (
          <RowActions
            label={t('sales.actionsFor', { label: saleLabel(row.original) })}
            actions={[
              {
                key: 'edit',
                label: t('sales.editAction'),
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
                label: t('sales.deleteAction'),
                destructive: true,
                onClick: () => requestDelete(row.original),
              },
            ]}
          />
        ),
      },
    ],
    [t, locale, location.search, requestDelete, cartText],
  );

  const createAction = (
    <Button
      render={<Link to={{ pathname: 'new', search: location.search }} />}
      nativeButton={false}
    >
      <PlusIcon aria-hidden='true' data-icon='inline-start' />
      {t('sales.createAction')}
    </Button>
  );

  const cartFilterItems = [
    { value: 'all', label: t('sales.allCarts') },
    ...carts.carts.map((cart) => ({
      value: cart.id,
      label: cartOptionLabel(cart),
    })),
  ];
  const methodItems = [
    { value: 'all', label: t('sales.allPaymentMethods') },
    ...SALES_PAYMENT_METHODS.map((value) => ({
      value,
      label: t(`sales.paymentMethods.${value}`),
    })),
  ];

  const filters = (
    <>
      <DataTableFilter label={t('sales.filterCart')}>
        <Select
          items={cartFilterItems}
          value={cartId ?? 'all'}
          onValueChange={(value) =>
            updateParams((next) => {
              if (!value || value === 'all') next.delete('cartId');
              else next.set('cartId', value);
              next.delete('page');
            })
          }
        >
          <SelectTrigger aria-label={t('sales.filterCart')} className='w-full'>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {cartFilterItems.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </DataTableFilter>
      <DataTableFilter label={t('sales.filterPaymentMethod')}>
        <Select
          items={methodItems}
          value={paymentMethod ?? 'all'}
          onValueChange={(value) =>
            updateParams((next) => {
              if (!value || value === 'all') next.delete('paymentMethod');
              else next.set('paymentMethod', value);
              next.delete('page');
            })
          }
        >
          <SelectTrigger
            aria-label={t('sales.filterPaymentMethod')}
            className='w-full'
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {methodItems.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </DataTableFilter>
      <DataTableFilter label={t('sales.filterDate')}>
        <DateRangePicker
          value={dateRange}
          placeholder={t('sales.dateRange')}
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
      <span>{t('sales.countLabel', { count: response.meta.total })}</span>
      <span className='font-medium text-foreground'>
        {t('sales.totalLabel')}:{' '}
        <span className='tabular-nums'>
          {formatAmount(response.meta.amountTotal, locale)}
        </span>
      </span>
    </span>
  ) : null;

  return (
    <PageContainer>
      <PageHeader
        title={t('sales.title')}
        description={t('sales.description')}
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
              aria-label={t('sales.search')}
              placeholder={t('sales.search')}
              {...inputProps}
            />
          }
          toolbar={() => (
            <ExportButton
              query={{
                q: search || undefined,
                cartId,
                paymentMethod,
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
          filterCount={
            (cartId ? 1 : 0) + (paymentMethod ? 1 : 0) + (hasDateFilter ? 1 : 0)
          }
          summary={summary}
          getColumnLabel={(column) => t(`sales.fields.${column.id}`)}
          sortableColumns={SORTABLE}
          emptyMessage={hasFilters ? t('sales.noResults') : t('sales.empty')}
          emptyAction={
            hasFilters ? undefined : canCreate ? createAction : undefined
          }
          renderCard={(row, card) => (
            <div className='flex items-start gap-3 rounded-lg border p-4'>
              <div className='flex min-w-0 flex-1 flex-col gap-1'>
                <span className='font-medium break-words'>
                  {formatDay(row.original.soldOn, locale)} ·{' '}
                  {cartText(row.original)}
                </span>
                <span className='text-sm text-muted-foreground'>
                  {t(`sales.paymentMethods.${row.original.paymentMethod}`)}
                  {row.original.reference ? ` · ${row.original.reference}` : ''}
                </span>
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
        path='sales'
        record={deletion.sale}
        copy={{
          copy: 'sales',
          label: deletion.sale ? saleLabel(deletion.sale) : '',
        }}
        onDeleted={() => {
          setDeletion({ open: false, sale: deletion.sale });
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
export interface SalesOutletContext {
  readonly reload: () => void;
}
