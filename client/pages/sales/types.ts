/** What the sales endpoints return; kept in one place so the page and the form agree. */
export const SALES_PAYMENT_METHODS = [
  'cash',
  'gcash',
  'paymaya',
  'card',
  'bank',
] as const;
export type SalesPaymentMethod = (typeof SALES_PAYMENT_METHODS)[number];

export interface Sale {
  id: string;
  /** A calendar day, `YYYY-MM-DD`. */
  soldOn: string;
  /** The cart this sale came from. */
  cartId: string;
  /** The cart's label as the server resolved it, so a row reads on its own. */
  cartCode: string | null;
  cartName: string | null;
  paymentMethod: SalesPaymentMethod;
  /** Gross takings, exact decimal text. */
  amount: string;
  reference: string | null;
  notes: string | null;
  createdById: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface SaleList {
  data: Sale[];
  meta: {
    page: number;
    pageSize: number;
    total: number;
    amountTotal: string;
  };
}

/** How a sale is named where one string is needed, such as a delete confirmation. */
export function saleLabel(
  sale: Pick<Sale, 'soldOn' | 'cartCode' | 'cartName'>,
): string {
  const cart = sale.cartCode
    ? `${sale.cartCode} · ${sale.cartName ?? ''}`.trim()
    : sale.cartName;
  return cart ? `${sale.soldOn} · ${cart}` : sale.soldOn;
}
