/** A `YYYY-MM-DD` day in the viewer's language, read as a calendar day rather than an instant. */
export function formatDay(day: string, locale: string): string {
  const [year, month, date] = day.split('-').map(Number) as [
    number,
    number,
    number,
  ];
  return new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(
    new Date(year, month - 1, date),
  );
}

/**
 * The restaurant's currency. Amounts are stored as exact decimal text; the currency lives in the presentation, since
 * one book has one currency and no exchange rate applies.
 */
export const CURRENCY = 'PHP';

/** The peso sign as the current language writes it, such as `₱` in English or `PHP` in some locales. */
export function currencySymbol(locale: string): string {
  return (
    new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: CURRENCY,
      currencyDisplay: 'narrowSymbol',
      maximumFractionDigits: 0,
    })
      .formatToParts(0)
      .find((part) => part.type === 'currency')?.value ?? CURRENCY
  );
}

/**
 * An exact decimal amount with two fraction digits, grouped for its language and placed by that language's currency
 * rules (`₱1,234.50`, `1.234,50 ₱`). The whole part is formatted from `BigInt` and the fraction is inserted at the
 * currency's own position, so no amount is ever rounded through a JavaScript number.
 */
export function formatAmount(amount: string, locale: string): string {
  const [whole, fraction = ''] = amount.split('.');
  const formatter = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: CURRENCY,
    currencyDisplay: 'narrowSymbol',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
  const decimal = new Intl.NumberFormat(locale)
    .formatToParts(1.5)
    .find((part) => part.type === 'decimal')?.value;
  const cents = `${fraction}00`.slice(0, 2);
  const parts = formatter.formatToParts(BigInt(whole));
  // Every locale renders the sign, the grouped digits and the symbol; the fraction goes directly after the digits, so
  // a currency that follows the number stays last.
  const lastInteger = parts.findLastIndex((part) => part.type === 'integer');
  return parts
    .map((part, index) =>
      index === lastInteger
        ? `${part.value}${decimal ?? '.'}${cents}`
        : part.value,
    )
    .join('');
}
