import { resolveListState } from '@nocobase/app-client';
import { useCan } from '@nocobase/app-plugin-authorization/client';
import { useLocale, useTranslation } from '@nocobase/i18n/client';
import type { ColumnDef } from '@tanstack/react-table';
import { type ReactElement, useMemo } from 'react';

import { DateRangePicker } from '#components/date-range-picker';
import { DataTable, DataTableFilter } from '#components/data-table';
import { PageContainer } from '#components/page-container';
import { PageHeader } from '#components/page-header';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '#components/ui/card';
import { useListData } from '#hooks/use-list-data';
import { useUrlSearch } from '#hooks/use-url-search';

import { ExportButton } from '../expenses/export-button.js';
import { formatAmount, formatDay } from '../expenses/format.js';
import type { DailyCartResponse, DailyCartTotal } from './types.js';

/** A `YYYY-MM-DD` day from the URL, ignoring anything malformed rather than sending it on. */
function readDay(value: string | null): string | undefined {
  return value !== null && /^\d{4}-\d{2}-\d{2}$/u.test(value)
    ? value
    : undefined;
}

/**
 * What each cart took on each day it traded.
 *
 * This is the nightly figure the business reviews: one line per cart per day, newest first, largest cart leading its
 * day. It reads the same sales grant as the book, so granting someone this summary grants them revenue.
 */
export default function SalesSummaryPage(): ReactElement {
  const { t } = useTranslation();
  const { locale } = useLocale();
  const permission = useCan({
    resource: { type: 'composite', id: 'sales.records' },
    action: 'view',
  });
  const { searchParams, updateParams, clear } = useUrlSearch({
    resetParams: ['page'],
  });
  const from = readDay(searchParams.get('from'));
  const to = readDay(searchParams.get('to'));
  const hasFilters = from !== undefined || to !== undefined;

  const remote = new URLSearchParams({
    ...(from ? { from } : {}),
    ...(to ? { to } : {}),
  });
  const requestPath = `sales/daily-by-cart${remote.size ? `?${remote}` : ''}`;
  const request = useListData<DailyCartResponse>(requestPath, {
    keepPreviousData: true,
  });
  const hasCurrentResponse = request.path === requestPath;
  const response = hasCurrentResponse ? request.data : undefined;
  const loading = request.loading;
  const error = request.error;
  const rows = response?.data ?? [];
  const listState = resolveListState(
    { data: response, error, isPending: loading && !hasCurrentResponse },
    rows.length,
    hasFilters,
  );

  const columns = useMemo<ColumnDef<DailyCartTotal>[]>(
    () => [
      {
        id: 'soldOn',
        enableHiding: false,
        header: t('salesSummary.columns.day'),
        cell: ({ row }) => (
          <span className='whitespace-nowrap text-muted-foreground'>
            {formatDay(row.original.soldOn, locale)}
          </span>
        ),
      },
      {
        id: 'cart',
        header: t('salesSummary.columns.cart'),
        cell: ({ row }) => (
          <span className='whitespace-nowrap font-medium'>
            {row.original.cartCode
              ? `${row.original.cartCode} · ${row.original.cartName ?? ''}`
              : (row.original.cartName ?? '—')}
          </span>
        ),
      },
      {
        id: 'driver',
        header: t('salesSummary.columns.driver'),
        cell: ({ row }) =>
          row.original.driver ?? (
            <span className='text-muted-foreground'>—</span>
          ),
      },
      {
        id: 'count',
        header: t('salesSummary.columns.count'),
        cell: ({ row }) => (
          <span className='block text-right tabular-nums'>
            {row.original.count}
          </span>
        ),
      },
      {
        id: 'amount',
        header: t('salesSummary.columns.amount'),
        cell: ({ row }) => (
          <span className='block text-right font-medium tabular-nums whitespace-nowrap'>
            {formatAmount(row.original.amount, locale)}
          </span>
        ),
      },
    ],
    [t, locale],
  );

  const grandTotal = rows.reduce(
    (cents, row) =>
      cents +
      BigInt(row.amount.split('.')[0] ?? '0') * 100n +
      BigInt(`${row.amount.split('.')[1] ?? ''}00`.slice(0, 2)),
    0n,
  );
  const cartCount = new Set(rows.map((row) => row.cartId)).size;

  return (
    <PageContainer>
      <PageHeader
        title={t('salesSummary.title')}
        description={t('salesSummary.description')}
        actions={
          permission.can ? (
            <ExportButton
              path='/api/sales/daily-by-cart/export'
              label={t('salesSummary.exportAction')}
              query={{ from, to }}
              disabled={!response || loading || Boolean(error)}
            />
          ) : undefined
        }
      />
      {permission.can === false && !permission.isPending ? (
        <p className='text-sm text-muted-foreground'>
          {t('salesSummary.forbidden')}
        </p>
      ) : (
        <>
          <div className='flex flex-wrap items-center gap-2'>
            <DataTableFilter label={t('salesSummary.filterDate')}>
              <DateRangePicker
                value={{ from, to }}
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
          </div>
          <div className='grid gap-3 sm:grid-cols-2'>
            <Card size='sm'>
              <CardHeader>
                <CardDescription>{t('salesSummary.kpi.total')}</CardDescription>
                <CardTitle className='text-xl tabular-nums'>
                  {formatAmount(
                    `${grandTotal / 100n}.${String(grandTotal % 100n).padStart(2, '0')}`,
                    locale,
                  )}
                </CardTitle>
              </CardHeader>
            </Card>
            <Card size='sm'>
              <CardHeader>
                <CardDescription>{t('salesSummary.kpi.carts')}</CardDescription>
                <CardTitle className='text-xl tabular-nums'>
                  {cartCount}
                </CardTitle>
              </CardHeader>
            </Card>
          </div>
          <DataTable
            columns={columns}
            data={rows}
            listState={listState}
            loading={loading}
            loadingIdentity={requestPath}
            onRetry={request.reload}
            onClearFilters={hasFilters ? () => clear() : undefined}
            filtered={hasFilters}
            filterCount={hasFilters ? 1 : 0}
            emptyMessage={
              hasFilters ? t('salesSummary.noResults') : t('salesSummary.empty')
            }
            pagination={false}
            showSelectedCount={false}
            getRowId={(row) => `${row.soldOn}:${row.cartId}`}
            renderCard={(row) => (
              <div className='flex flex-col gap-1 rounded-lg border p-4'>
                <span className='font-medium'>
                  {formatDay(row.original.soldOn, locale)} ·{' '}
                  {row.original.cartCode
                    ? `${row.original.cartCode} · ${row.original.cartName ?? ''}`
                    : (row.original.cartName ?? '—')}
                </span>
                <span className='text-sm text-muted-foreground'>
                  {row.original.driver ?? t('salesSummary.noDriver')} ·{' '}
                  {t('salesSummary.payments', { count: row.original.count })}
                </span>
                <span className='font-medium tabular-nums'>
                  {formatAmount(row.original.amount, locale)}
                </span>
              </div>
            )}
          />
        </>
      )}
    </PageContainer>
  );
}
