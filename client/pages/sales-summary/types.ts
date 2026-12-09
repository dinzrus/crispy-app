/** What the per-cart daily summary endpoint returns: each cart's takings for each day it traded. */
export interface DailyCartTotal {
  /** `YYYY-MM-DD`. */
  soldOn: string;
  cartId: string;
  cartCode: string | null;
  cartName: string | null;
  driver: string | null;
  /** Exact decimal text. */
  amount: string;
  count: number;
}

export interface DailyCartResponse {
  data: DailyCartTotal[];
  meta: { total: number };
}
