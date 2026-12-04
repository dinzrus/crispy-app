/** What the expenses endpoints return; kept in one place so the page and the form agree. */
export const EXPENSE_CATEGORIES = [
  'ingredients',
  'supplies',
  'utilities',
  'rent',
  'payroll',
  'transport',
  'equipment',
  'marketing',
  'other',
] as const;

export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];

export interface Expense {
  id: string;
  title: string;
  category: ExpenseCategory;
  /** Exact decimal text, such as "1250.50". */
  amount: string;
  /** A calendar day, `YYYY-MM-DD`. */
  spentOn: string;
  vendor: string | null;
  /** The vendor's invoice or receipt number; not every purchase has one. */
  invoiceNumber: string | null;
  notes: string | null;
  createdById: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ExpenseList {
  data: Expense[];
  meta: {
    page: number;
    pageSize: number;
    total: number;
    amountTotal: string;
  };
}
