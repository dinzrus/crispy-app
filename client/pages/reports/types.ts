/** The report tabs and the summary shape the reports endpoint returns. */
export const REPORT_TABS = ['category', 'month', 'vendor', 'ledger'] as const;
export type ReportTab = (typeof REPORT_TABS)[number];

export interface ReportSummaryRow {
  key: string | null;
  total: string;
  count: number;
}

export interface ReportSummary {
  data: ReportSummaryRow[];
  meta: {
    report: 'category' | 'month' | 'vendor';
    from: string | null;
    to: string | null;
    total: string;
    count: number;
    average: string;
  };
}

/** One grouped row as the table presents it, with the label and share already resolved for this language. */
export interface ReportDisplayRow {
  id: string;
  label: string;
  count: number;
  total: string;
  share: number;
}
