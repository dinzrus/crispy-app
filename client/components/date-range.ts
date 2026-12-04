/** Calendar-day helpers shared by the date-range picker and the pages that store plain days. */

export type DayString = string;

export interface DateRangeValue {
  /** The first day included; `undefined` keeps the range open at the start. */
  readonly from?: DayString;
  /** The last day included; `undefined` keeps the range open at the end. */
  readonly to?: DayString;
}

/** A calendar day as a local `Date`, so no time zone can shift it by a day. */
export function parseDay(day: DayString | undefined): Date | undefined {
  if (!day) return undefined;
  const [year, month, date] = day.split('-').map(Number) as [
    number,
    number,
    number,
  ];
  const value = new Date(year, month - 1, date);
  return Number.isNaN(value.getTime()) ? undefined : value;
}

/** A `Date` as its own calendar day, never an instant. */
export function formatDayString(date: Date | undefined): DayString | undefined {
  if (!date) return undefined;
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');
}
