import { resolveListState } from '@nocobase/app-client';
import { useCan } from '@nocobase/app-plugin-authorization/client';
import { useLocale, useTranslation } from '@nocobase/i18n/client';
import type { ColumnDef } from '@tanstack/react-table';
import { type ReactElement, useMemo, useRef } from 'react';

import { DateRangePicker } from '#components/date-range-picker';
import {
  DataTable,
  DataTableColumnHeader,
  DataTableFilter,
} from '#components/data-table';
import { PageContainer } from '#components/page-container';
import { PageHeader } from '#components/page-header';
import { Alert, AlertDescription, AlertTitle } from '#components/ui/alert';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '#components/ui/card';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#components/ui/select';
import { Tabs, TabsList, TabsTrigger } from '#components/ui/tabs';
import { useListData } from '#hooks/use-list-data';
import {
  readTableUrlState,
  useTableUrlState,
} from '#hooks/use-table-url-state';
import { useUrlSearch } from '#hooks/use-url-search';

import {
  EXPENSE_CATEGORIES,
  type Expense,
  type ExpenseCategory,
  type ExpenseList,
} from '../expenses/types.js';
import { ExportButton } from '../expenses/export-button.js';
import { formatAmount, formatDay } from '../expenses/format.js';
import { ReportChart } from './chart.js';
import { formatMonth, formatShare } from './format.js';
import {
  REPORT_TABS,
  type ReportDisplayRow,
  type ReportSummary,
  type ReportTab,
} from './types.js';

const PAGE_SIZES = [10, 20, 50] as const;
const SORTABLE = ['spentOn', 'amount', 'title'] as const;
const DEFAULT_SORT = [{ id: 'spentOn', desc: true }];

function isReportTab(value: string | null): value is ReportTab {
  return REPORT_TABS.some((tab) => tab === value);
}

function isCategory(value: string | null): value is ExpenseCategory {
  return EXPENSE_CATEGORIES.some((category) => category === value);
}

/** A `YYYY-MM-DD` day from the URL, ignoring anything malformed rather than sending it on. */
function readDay(value: string | null): string | undefined {
  return value !== null && /^\d{4}-\d{2}-\d{2}$/u.test(value)
    ? value
    : undefined;
}

export default function ReportsPage(): ReactElement {
  const { t } = useTranslation();
  const { locale } = useLocale();
  const viewPermission = useCan({
    resource: { type: 'composite', id: 'expenses.records' },
    action: 'view',
  });
  const searchRef = useRef<HTMLInputElement>(null);

  const { searchParams, search, text, inputProps, updateParams, clear } =
    useUrlSearch({ resetParams: ['page', 'pageSize'] });
  const reportParam = searchParams.get('report');
  const report: ReportTab = isReportTab(reportParam) ? reportParam : 'category';
  const categoryParam = searchParams.get('category');
  const category = isCategory(categoryParam) ? categoryParam : undefined;
  const from = readDay(searchParams.get('from'));
  const to = readDay(searchParams.get('to'));
  const hasFilters =
    text.trim() !== '' ||
    category !== undefined ||
    from !== undefined ||
    to !== undefined;

  const parsed = readTableUrlState(searchParams, {
    defaultPageSize: PAGE_SIZES[0],
    pageSizeOptions: PAGE_SIZES,
    sortColumns: SORTABLE,
    sortFormat: 'orderBy',
    defaultSorting: DEFAULT_SORT,
  });
  const page = parsed.paginationState.pageIndex + 1;
  const pageSize = parsed.paginationState.pageSize;
  const sort = parsed.sortingState[0]?.id;
  const order = parsed.sortingState[0]
    ? parsed.sortingState[0].desc
      ? 'desc'
      : 'asc'
    : undefined;

  const ledgerParams = new URLSearchParams({
    page: String(page),
    pageSize: String(pageSize),
    ...(sort ? { sort } : {}),
    ...(order ? { order } : {}),
    ...(search ? { q: search } : {}),
    ...(category ? { category } : {}),
    ...(from ? { from } : {}),
    ...(to ? { to } : {}),
  });
  const ledgerPath = `expenses?${ledgerParams}`;
  const ledgerRequest = useListData<ExpenseList>(ledgerPath, {
    active: report === 'ledger',
    keepPreviousData: true,
  });
  const ledgerHasCurrentResponse = ledgerRequest.path === ledgerPath;
  const ledgerRows = ledgerHasCurrentResponse
    ? (ledgerRequest.data?.data ?? [])
    : [];
  const ledger = ledgerHasCurrentResponse ? ledgerRequest.data : undefined;
  const tableState = useTableUrlState({
    active: report === 'ledger',
    revision: ledgerRequest.revision,
    defaultPageSize: PAGE_SIZES[0],
    pageSizeOptions: PAGE_SIZES,
    sortColumns: SORTABLE,
    sortFormat: 'orderBy',
    defaultSorting: DEFAULT_SORT,
    rowCount:
      ledgerHasCurrentResponse && !ledgerRequest.loading && !ledgerRequest.error
        ? ledgerRequest.data?.meta.total
        : undefined,
  });

  const summaryParams = new URLSearchParams({
    report: report === 'ledger' ? 'category' : report,
    ...(search ? { q: search } : {}),
    ...(category ? { category } : {}),
    ...(from ? { from } : {}),
    ...(to ? { to } : {}),
  });
  const summaryPath = `reports/summary?${summaryParams}`;
  const summaryRequest = useListData<ReportSummary>(summaryPath, {
    active: report !== 'ledger',
    keepPreviousData: true,
  });
  const summaryHasCurrentResponse = summaryRequest.path === summaryPath;
  const summary = summaryHasCurrentResponse ? summaryRequest.data : undefined;

  const ledgerError = tableState.error ?? ledgerRequest.error;
  const error = report === 'ledger' ? ledgerError : summaryRequest.error;
  const loading =
    report === 'ledger' ? ledgerRequest.loading : summaryRequest.loading;

  const summaryState = resolveListState(
    {
      data: summaryHasCurrentResponse ? summaryRequest.data : undefined,
      error: summaryRequest.error,
      isPending: summaryRequest.loading && !summaryHasCurrentResponse,
    },
    summary?.data.length ?? 0,
    hasFilters,
  );
  const ledgerState = resolveListState(
    {
      data: ledgerHasCurrentResponse ? ledgerRequest.data : undefined,
      error: ledgerError,
      isPending: ledgerRequest.loading && !ledgerHasCurrentResponse,
    },
    ledger?.meta.total ?? 0,
    hasFilters,
  );
  const listState = report === 'ledger' ? ledgerState : summaryState;

  function groupLabel(
    kind: 'category' | 'month' | 'vendor',
    key: string | null,
  ): string {
    if (kind === 'month') return key ? formatMonth(key, locale) : '—';
    if (kind === 'vendor') return key ?? t('reports.noVendor');
    if (!key) return t('expenses.categories.other');
    return t(`expenses.categories.${key}`);
  }

  const summaryRows = useMemo<ReportDisplayRow[]>(() => {
    if (!summary) return [];
    const whole = Number(summary.meta.total);
    return summary.data.map((row) => ({
      id: `${summary.meta.report}:${row.key ?? 'none'}`,
      label: groupLabel(summary.meta.report, row.key),
      count: row.count,
      total: row.total,
      share: whole ? (Number(row.total) / whole) * 100 : 0,
    }));
    // `groupLabel` reads the current locale and translation; both are in the dependencies.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [summary, locale, t]);

  const groupColumnTitle =
    report === 'month'
      ? t('reports.columns.month')
      : report === 'vendor'
        ? t('reports.columns.vendor')
        : t('reports.columns.category');

  const summaryColumns = useMemo<ColumnDef<ReportDisplayRow>[]>(
    () => [
      {
        accessorKey: 'label',
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title={groupColumnTitle} />
        ),
        cell: ({ row }) => (
          <span className='font-medium'>{row.original.label}</span>
        ),
      },
      {
        accessorKey: 'count',
        header: ({ column }) => (
          <DataTableColumnHeader
            column={column}
            title={t('reports.columns.count')}
          />
        ),
        cell: ({ row }) => (
          <span className='block text-right tabular-nums'>
            {new Intl.NumberFormat(locale).format(row.original.count)}
          </span>
        ),
      },
      {
        accessorKey: 'total',
        header: ({ column }) => (
          <DataTableColumnHeader
            column={column}
            title={t('reports.columns.total')}
          />
        ),
        cell: ({ row }) => (
          <span className='block text-right font-medium tabular-nums whitespace-nowrap'>
            {formatAmount(row.original.total, locale)}
          </span>
        ),
        sortingFn: (left, right) =>
          Number(left.original.total) - Number(right.original.total),
      },
      {
        accessorKey: 'share',
        header: ({ column }) => (
          <DataTableColumnHeader
            column={column}
            title={t('reports.columns.share')}
          />
        ),
        cell: ({ row }) => (
          <span className='block text-right tabular-nums'>
            {formatShare(row.original.share)}
          </span>
        ),
        sortingFn: (left, right) => left.original.share - right.original.share,
      },
    ],
    [t, locale, groupColumnTitle],
  );

  const ledgerColumns = useMemo<ColumnDef<Expense>[]>(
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
        accessorKey: 'vendor',
        enableSorting: false,
        header: t('expenses.fields.vendor'),
        cell: ({ row }) =>
          row.original.vendor ?? (
            <span className='text-muted-foreground'>—</span>
          ),
      },
      {
        accessorKey: 'invoiceNumber',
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
    ],
    [t, locale],
  );

  const totalAmount =
    report === 'ledger' ? ledger?.meta.amountTotal : summary?.meta.total;
  const expenseCount =
    report === 'ledger' ? ledger?.meta.total : summary?.meta.count;
  const averageAmount =
    report === 'ledger'
      ? ledger && ledger.meta.total
        ? (Number(ledger.meta.amountTotal) / ledger.meta.total).toFixed(2)
        : undefined
      : summary?.meta.average;
  const topSummaryRow = summary
    ? [...summary.data].sort(
        (left, right) => Number(right.total) - Number(left.total),
      )[0]
    : undefined;
  const periodText =
    !from && !to
      ? t('reports.allTime')
      : from && to
        ? t('expenses.dateRange.to', {
            from: formatDay(from, locale),
            to: formatDay(to, locale),
          })
        : from
          ? t('expenses.dateRange.since', { date: formatDay(from, locale) })
          : t('expenses.dateRange.until', { date: formatDay(to!, locale) });

  const kpiTopLabel =
    report === 'month'
      ? t('reports.kpi.biggestMonth')
      : report === 'vendor'
        ? t('reports.kpi.topVendor')
        : report === 'ledger'
          ? t('reports.kpi.period')
          : t('reports.kpi.topCategory');
  const kpiTopValue =
    report === 'ledger'
      ? periodText
      : topSummaryRow
        ? groupLabel(report, topSummaryRow.key)
        : '—';

  const summaryNote =
    report === 'ledger'
      ? ledger
        ? t('reports.summary.ledger', { count: ledger.meta.total })
        : null
      : summary
        ? t(`reports.summary.${summary.meta.report}`, {
            count: summary.data.length,
          })
        : null;

  const canView = viewPermission.can !== false || viewPermission.isPending;
  const exportReady = report === 'ledger' ? Boolean(ledger) : Boolean(summary);
  const exportDisabled =
    !viewPermission.can || !exportReady || loading || Boolean(error);

  const searchBox = (
    <input
      ref={searchRef}
      type='search'
      className='h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50'
      aria-label={t('reports.search')}
      placeholder={t('reports.search')}
      {...inputProps}
    />
  );

  const categoryItems = [
    { value: 'all', label: t('reports.allCategories') },
    ...EXPENSE_CATEGORIES.map((value) => ({
      value,
      label: t(`expenses.categories.${value}`),
    })),
  ];

  const filters = (
    <>
      <DataTableFilter label={t('reports.filterCategory')}>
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
            aria-label={t('reports.filterCategory')}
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
      <DataTableFilter label={t('reports.filterDate')}>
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
    </>
  );

  function clearFilters(): void {
    clear((params) => {
      params.delete('category');
      params.delete('from');
      params.delete('to');
    });
    searchRef.current?.focus();
  }

  const exportQuery =
    report === 'ledger'
      ? {
          q: search || undefined,
          category,
          from,
          to,
          sort,
          order,
        }
      : {
          report,
          q: search || undefined,
          category,
          from,
          to,
        };

  return (
    <PageContainer>
      <PageHeader
        title={t('reports.title')}
        description={t('reports.description')}
        actions={
          canView ? (
            <ExportButton
              path={
                report === 'ledger'
                  ? '/api/expenses/export'
                  : '/api/reports/export'
              }
              label={
                report === 'ledger'
                  ? t('reports.exportLedgerAction')
                  : t('reports.exportAction')
              }
              query={exportQuery}
              disabled={exportDisabled}
            />
          ) : undefined
        }
      />
      {!canView ? (
        <Alert variant='destructive'>
          <AlertTitle>{t('reports.title')}</AlertTitle>
          <AlertDescription>{t('reports.forbidden')}</AlertDescription>
        </Alert>
      ) : (
        <>
          <div className='grid gap-3 sm:grid-cols-2 xl:grid-cols-4'>
            <KpiCard
              label={t('reports.kpi.total')}
              value={
                totalAmount === undefined
                  ? '—'
                  : formatAmount(totalAmount, locale)
              }
            />
            <KpiCard
              label={t('reports.kpi.count')}
              value={
                expenseCount === undefined
                  ? '—'
                  : new Intl.NumberFormat(locale).format(expenseCount)
              }
            />
            <KpiCard
              label={t('reports.kpi.average')}
              value={
                averageAmount === undefined
                  ? '—'
                  : formatAmount(averageAmount, locale)
              }
            />
            <KpiCard label={kpiTopLabel} value={kpiTopValue} />
          </div>
          <Tabs
            value={report}
            onValueChange={(value) =>
              updateParams((next) => {
                if (value === 'category') next.delete('report');
                else next.set('report', String(value));
                next.delete('page');
              })
            }
          >
            <TabsList className='w-full sm:w-fit'>
              {REPORT_TABS.map((tab) => (
                <TabsTrigger key={tab} value={tab}>
                  {t(`reports.tabs.${tab}`)}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          {report === 'ledger' ? (
            <DataTable
              columns={ledgerColumns}
              data={ledgerRows}
              manualPagination
              manualSorting
              rowCount={ledger?.meta.total ?? 0}
              paginationState={tableState.paginationState}
              onPaginationChange={tableState.onPaginationChange}
              sortingState={tableState.sortingState}
              onSortingChange={tableState.onSortingChange}
              pageSizeOptions={PAGE_SIZES}
              getRowId={(row) => row.id}
              showSelectedCount={false}
              loading={ledgerRequest.loading}
              loadingIdentity={ledgerPath}
              listState={listState}
              onRetry={ledgerRequest.reload}
              onClearFilters={hasFilters ? clearFilters : undefined}
              filtered={hasFilters}
              search={searchBox}
              filters={filters}
              filterCount={(category ? 1 : 0) + (from || to ? 1 : 0)}
              summary={summaryNote}
              sortableColumns={SORTABLE}
              emptyMessage={
                hasFilters ? t('reports.filteredEmpty') : t('reports.empty')
              }
            />
          ) : (
            <DataTable
              columns={summaryColumns}
              data={summaryRows}
              pagination={false}
              getRowId={(row) => row.id}
              showSelectedCount={false}
              loading={summaryRequest.loading}
              loadingIdentity={summaryPath}
              listState={listState}
              onRetry={summaryRequest.reload}
              onClearFilters={hasFilters ? clearFilters : undefined}
              filtered={hasFilters}
              search={searchBox}
              filters={filters}
              filterCount={(category ? 1 : 0) + (from || to ? 1 : 0)}
              summary={summaryNote}
              emptyMessage={
                hasFilters ? t('reports.filteredEmpty') : t('reports.empty')
              }
            />
          )}

          {report !== 'ledger' && summary && summary.data.length > 0 ? (
            <Card>
              <CardHeader>
                <CardTitle>{t('reports.chart.title')}</CardTitle>
                <CardDescription>
                  {t(`reports.chart.${report}`)}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ReportChart kind={report} rows={summaryRows} locale={locale} />
              </CardContent>
            </Card>
          ) : null}
        </>
      )}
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
