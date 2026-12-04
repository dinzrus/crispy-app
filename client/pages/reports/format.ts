/** A `YYYY-MM` month in the viewer's language, as a month rather than an instant. */
export function formatMonth(month: string, locale: string): string {
  const [year, number] = month.split('-').map(Number) as [number, number];
  return new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
  }).format(new Date(year, number - 1, 1));
}

/** One decimal of a whole, for the share column. */
export function formatShare(share: number): string {
  return `${share.toFixed(1)}%`;
}

/** A chart axis label: the currency and amount without cents, shortened for wide values. */
export function formatCompactAmount(amount: string, locale: string): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'PHP',
    currencyDisplay: 'narrowSymbol',
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(Number(amount));
}
