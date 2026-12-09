import { listStateShowsData, resolveListState } from '@nocobase/app-client';
import { useCan } from '@nocobase/app-plugin-authorization/client';
import { useLocale, useTranslation } from '@nocobase/i18n/client';
import type { ColumnDef } from '@tanstack/react-table';
import { type ReactElement, useMemo } from 'react';

import { DateRangePicker } from '#components/date-range-picker';
import { DataTable, DataTableFilter } from '#components/data-table';
import { ExportButton } from '../expenses/export-button.js';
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

import { formatAmount } from '../expenses/format.js';
import { formatMonth } from '../reports/format.js';
import type { ProfitMonth, ProfitResponse } from './types.js';

/** A `YYYY-MM-DD` day from the URL, ignoring anything malformed rather than sending it on. */
function readDay(value: string | null): string | undefined {
  return value !== null && /^\d{4}-\d{2}-\d{2}$/u.test(value)
    ? value
    : undefined;
}

export default function ProfitPage(): ReactElement {
  const { t } = useTranslation();
  const { locale } = useLocale();
  // The report nets costs against revenue, so it shows only to someone holding both grants.
  const expensePermission = useCan({
    resource: { type: 'composite', id: 'expenses.records' },
    action: 'view',
  });
  const salesPermission = useCan({
    resource: { type: 'composite', id: 'sales.records' },
    action: 'view',
  });

  const { searchParams, updateParams, clear } = useUrlSearch({
    resetParams: ['page'],
  });
  const from = readDay(searchParams.get('from'));
  const to = readDay(searchParams.get('to'));

  const query = new URLSearchParams({
    ...(from ? { from } : {}),
    ...(to ? { to } : {}),
  });
  const requestPath = `reports/profit${query.size ? `?${query}` : ''}`;
  const request = useListData<ProfitResponse>(requestPath);
  const response = request.data;
  const error = request.error;
  const loading = request.loading;
  const hasFilters = from !== undefined || to !== undefined;

  const listState = resolveListState(
    { data: response, error, isPending: loading && !response },
    response?.data.length ?? 0,
    hasFilters,
  );

  // Pending checks stay open (the page shows its loading state); a resolved `false` on either grant hides everything.
  const bothGrants =
    expensePermission.can !== false && salesPermission.can !== false;
  const canView = bothGrants;

  const months = response?.data ?? [];
  const totals = response?.meta.total;

  const columns = useMemo<ColumnDef<ProfitMonth>[]>(
    () => [
      {
        id: 'month',
        enableHiding: false,
        header: t('profit.columns.month'),
        cell: ({ row }) =>
          row.original.key === 'total' ? (
            <span className='font-medium'>{t('profit.totalRow')}</span>
          ) : (
            <span className='whitespace-nowrap font-medium'>
              {formatMonth(row.original.key, locale)}
            </span>
          ),
      },
      {
        id: 'revenue',
        header: t('profit.columns.revenue'),
        cell: ({ row }) => (
          <span className='block text-right tabular-nums whitespace-nowrap'>
            {formatAmount(row.original.revenue, locale)}
          </span>
        ),
      },
      {
        id: 'cost',
        header: t('profit.columns.cost'),
        cell: ({ row }) => (
          <span className='block text-right tabular-nums whitespace-nowrap'>
            {formatAmount(row.original.cost, locale)}
          </span>
        ),
      },
      {
        id: 'net',
        header: t('profit.columns.net'),
        cell: ({ row }) => (
          <span
            className={
              row.original.net.startsWith('-')
                ? 'block text-right font-medium tabular-nums whitespace-nowrap text-destructive'
                : 'block text-right font-medium tabular-nums whitespace-nowrap'
            }
          >
            {formatAmount(row.original.net, locale)}
          </span>
        ),
      },
      {
        id: 'margin',
        header: t('profit.columns.margin'),
        cell: ({ row }) => (
          <span className='block text-right tabular-nums whitespace-nowrap'>
            {row.original.margin === null ? '—' : `${row.original.margin}%`}
          </span>
        ),
      },
    ],
    [t, locale],
  );

  const filters = (
    <DataTableFilter label={t('profit.filterDate')}>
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
  );

  return (
    <PageContainer>
      <PageHeader
        title={t('profit.title')}
        description={t('profit.description')}
        actions={
          bothGrants ? (
            <ExportButton
              path='/api/reports/export'
              label={t('profit.exportAction')}
              query={{ report: 'month', from, to }}
              disabled={!response || loading || Boolean(error)}
            />
          ) : undefined
        }
      />
      {!canView ? (
        <p className='text-sm text-muted-foreground'>{t('profit.forbidden')}</p>
      ) : (
        <>
          <div className='flex flex-wrap items-center gap-2'>{filters}</div>
          <div className='grid gap-3 sm:grid-cols-2 xl:grid-cols-4'>
            <KpiCard
              label={t('profit.kpi.revenue')}
              value={totals ? formatAmount(totals.revenue, locale) : '—'}
            />
            <KpiCard
              label={t('profit.kpi.cost')}
              value={totals ? formatAmount(totals.cost, locale) : '—'}
            />
            <KpiCard
              label={t('profit.kpi.net')}
              value={totals ? formatAmount(totals.net, locale) : '—'}
            />
            <KpiCard
              label={t('profit.kpi.margin')}
              value={
                totals?.margin === null || totals === undefined
                  ? '—'
                  : `${totals.margin}%`
              }
            />
          </div>
          <DataTable
            columns={columns}
            data={months}
            listState={listState}
            loading={loading}
            loadingIdentity={requestPath}
            onRetry={request.reload}
            onClearFilters={hasFilters ? () => clear() : undefined}
            filtered={hasFilters}
            filterCount={hasFilters ? 1 : 0}
            emptyMessage={t('profit.empty')}
            pagination={false}
            showSelectedCount={false}
            getRowId={(row) => row.key}
            // One card per month on a phone: the figures stack instead of a table scrolling sideways.
            renderCard={(row) => (
              <div className='flex flex-col gap-2 rounded-lg border p-4'>
                <span className='font-medium'>
                  {row.original.key === 'total'
                    ? t('profit.totalRow')
                    : formatMonth(row.original.key, locale)}
                </span>
                <dl className='grid grid-cols-2 gap-x-4 gap-y-1 text-sm'>
                  <dt className='text-muted-foreground'>
                    {t('profit.columns.revenue')}
                  </dt>
                  <dd className='text-right tabular-nums'>
                    {formatAmount(row.original.revenue, locale)}
                  </dd>
                  <dt className='text-muted-foreground'>
                    {t('profit.columns.cost')}
                  </dt>
                  <dd className='text-right tabular-nums'>
                    {formatAmount(row.original.cost, locale)}
                  </dd>
                  <dt className='text-muted-foreground'>
                    {t('profit.columns.net')}
                  </dt>
                  <dd
                    className={
                      row.original.net.startsWith('-')
                        ? 'text-right font-medium tabular-nums text-destructive'
                        : 'text-right font-medium tabular-nums'
                    }
                  >
                    {formatAmount(row.original.net, locale)}
                  </dd>
                  <dt className='text-muted-foreground'>
                    {t('profit.columns.margin')}
                  </dt>
                  <dd className='text-right tabular-nums'>
                    {row.original.margin === null
                      ? '—'
                      : `${row.original.margin}%`}
                  </dd>
                </dl>
              </div>
            )}
          />
          {months.length === 0 && listStateShowsData(listState) ? (
            <p className='text-sm text-muted-foreground'>{t('profit.empty')}</p>
          ) : null}
        </>
      )}
      <p className='text-xs text-muted-foreground'>{t('profit.footnote')}</p>
    </PageContainer>
  );
}

function KpiCard({
  label,
  value,
}: {
  readonly label: string;
  readonly value: string;
}): ReactElement {
  return (
    <Card size='sm'>
      <CardHeader>
        <CardDescription>{label}</CardDescription>
        <CardTitle className='text-xl tabular-nums'>{value}</CardTitle>
      </CardHeader>
    </Card>
  );
}
