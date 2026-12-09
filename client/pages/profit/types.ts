/** The profit-and-loss series the reports endpoint returns. */
export interface ProfitMonth {
  /** `YYYY-MM`, or `total` for the summary row. */
  key: string;
  revenue: string;
  cost: string;
  net: string;
  margin: string | null;
  revenueCount: number;
  costCount: number;
}

export interface ProfitResponse {
  data: ProfitMonth[];
  meta: { total: ProfitMonth };
}
