import { useApiClient } from '@nocobase/app-client';
import { useEffect, useState } from 'react';

import type { Cart, CartList } from './types.js';

export interface UseCartsResult {
  /** Every active cart, ordered by code. This is what a new sale offers. */
  readonly carts: readonly Cart[];
  readonly loading: boolean;
  readonly error: unknown;
}

/**
 * The active carts, read once per mount.
 *
 * A sale records which cart took the money, so the form needs the list before it can show a chooser. Retired carts are
 * left out: they keep their history but take no new sales. A failure is reported, never swallowed into an empty list —
 * an empty chooser would look like "there are no carts" when the read itself failed.
 */
export function useCarts(): UseCartsResult {
  const api = useApiClient();
  const [state, setState] = useState<{
    readonly carts: readonly Cart[];
    readonly loading: boolean;
    readonly error: unknown;
  }>({ carts: [], loading: true, error: undefined });

  useEffect(() => {
    const controller = new AbortController();
    api
      .request<CartList>({
        path: `carts?status=active&pageSize=200`,
        signal: controller.signal,
      })
      .then(
        (result) => {
          if (!controller.signal.aborted)
            setState({ carts: result.data, loading: false, error: undefined });
        },
        (error: unknown) => {
          if (!controller.signal.aborted)
            setState({ carts: [], loading: false, error });
        },
      );
    return () => controller.abort();
  }, [api]);

  return state;
}

/** How a cart reads inside a chooser: its code, its name, and the driver when there is one. */
export function cartOptionLabel(cart: Cart): string {
  return cart.driver
    ? `${cart.code} · ${cart.name} — ${cart.driver}`
    : `${cart.code} · ${cart.name}`;
}
