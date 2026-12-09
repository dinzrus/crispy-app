/**
 * Exact money as decimal text. Every amount in this application is stored as `decimal(12,2)` and read back as text;
 * nothing here converts through a JavaScript number, so a total is never rounded by the runtime.
 */

/** Decimal text with exactly two fraction digits: SQLite returns `4300` for a `4300.00` cell. */
export function toMoney(value: string | number | null | undefined): string {
  const text = value === null || value === undefined ? '0' : String(value);
  const negative = text.startsWith('-');
  const digits = negative ? text.slice(1) : text;
  const [whole = '0', fraction = ''] = digits.split('.');
  const cents = `${fraction}00`.slice(0, 2);
  return `${negative ? '-' : ''}${whole}.${cents}`;
}

/** A decimal amount in integer cents, for sums that must stay exact. */
export function centsOf(value: string | number | null | undefined): bigint {
  const text = toMoney(value);
  const negative = text.startsWith('-');
  const [whole = '0', fraction = '00'] = (
    negative ? text.slice(1) : text
  ).split('.');
  const cents = BigInt(`${whole}${fraction}`);
  return negative ? -cents : cents;
}

/** Integer cents back to decimal text. */
export function moneyOf(cents: bigint): string {
  const negative = cents < 0n;
  const digits = (negative ? -cents : cents).toString().padStart(3, '0');
  return `${negative ? '-' : ''}${digits.slice(0, -2)}.${digits.slice(-2)}`;
}

/** The difference `left − right`, exact. */
export function subtractMoney(
  left: string | number | null | undefined,
  right: string | number | null | undefined,
): string {
  return moneyOf(centsOf(left) - centsOf(right));
}
