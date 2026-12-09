/** What the carts endpoints return; kept in one place so the page, the form and the sales form agree. */
export const CART_STATUSES = ['active', 'inactive'] as const;
export type CartStatus = (typeof CART_STATUSES)[number];

export interface Cart {
  id: string;
  /** Short label the crew uses: "1", "A". Unique across carts. */
  code: string;
  name: string;
  /** The person who owns the cart. */
  owner: string | null;
  /** The person who drives it out, when that is someone other than the owner. */
  driver: string | null;
  status: CartStatus;
  /** A calendar day, `YYYY-MM-DD`, when the cart started trading. */
  startedOn: string | null;
  notes: string | null;
  createdById: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CartList {
  data: Cart[];
  meta: {
    page: number;
    pageSize: number;
    total: number;
  };
}

/** How a cart is named where one string is needed, such as a menu entry or a delete confirmation. */
export function cartLabel(cart: Pick<Cart, 'code' | 'name'>): string {
  return `${cart.code} · ${cart.name}`;
}
