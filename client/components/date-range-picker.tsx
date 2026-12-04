import { useLocale, useTranslation } from '@nocobase/i18n/client';
import { format, type Locale } from 'date-fns';
import { enUS, zhCN } from 'date-fns/locale';
import { CalendarIcon, ChevronDownIcon } from 'lucide-react';
import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type ComponentType,
  type ReactElement,
  type Ref,
} from 'react';
import { cn } from 'cn';

import {
  formatDayString,
  parseDay,
  type DateRangeValue,
  type DayString,
} from '#components/date-range';
import { Button } from '#components/ui/button';
import { Calendar, CalendarDayButton } from '#components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '#components/ui/popover';

/** How the calendar reads a click: one day, or the two ends of a span. */
type PickMode = 'day' | 'range';

export interface DateRangePickerProps {
  readonly id?: string;
  readonly value: DateRangeValue;
  /** Called with the chosen bounds; both missing when the filter is cleared. */
  readonly onChange: (range: DateRangeValue) => void;
  readonly disabled?: boolean;
  readonly placeholder?: string;
  readonly locale?: Locale;
  readonly className?: string;
}

/** One `date-fns` locale per interface language the application offers; add a line when you add a language. */
function interfaceDateLocale(language: string): Locale {
  return language.startsWith('zh') ? zhCN : enUS;
}

type DayButtonProps = ComponentProps<typeof CalendarDayButton>;
// Its remaining props, `ref` included (a plain prop in React 19), reach the underlying Button.
const CalendarDayButtonWithRef = CalendarDayButton as ComponentType<
  DayButtonProps & { readonly ref: Ref<HTMLButtonElement> }
>;

/** The registry's day button keeps a focus ref it never attaches; attach one so arrow keys move the real focus. */
function FocusedDayButton(props: DayButtonProps): ReactElement {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (props.modifiers.focused) ref.current?.focus();
  }, [props.modifiers.focused]);
  return <CalendarDayButtonWithRef {...props} ref={ref} />;
}

/** A named span of days the filter offers beside free selection. */
interface Preset {
  readonly key: string;
  readonly labelKey: string;
  readonly range: (today: Date) => DateRangeValue;
}

function startOfMonth(date: Date, offset = 0): Date {
  return new Date(date.getFullYear(), date.getMonth() + offset, 1);
}

function endOfMonth(date: Date, offset = 0): Date {
  return new Date(date.getFullYear(), date.getMonth() + offset + 1, 0);
}

const PRESETS: readonly Preset[] = [
  {
    key: 'today',
    labelKey: 'expenses.datePresets.today',
    range: (today) => ({
      from: formatDayString(today),
      to: formatDayString(today),
    }),
  },
  {
    key: 'last7',
    labelKey: 'expenses.datePresets.last7Days',
    range: (today) => {
      const start = new Date(today);
      start.setDate(start.getDate() - 6);
      return { from: formatDayString(start), to: formatDayString(today) };
    },
  },
  {
    key: 'thisMonth',
    labelKey: 'expenses.datePresets.thisMonth',
    range: (today) => ({
      from: formatDayString(startOfMonth(today)),
      to: formatDayString(endOfMonth(today)),
    }),
  },
  {
    key: 'lastMonth',
    labelKey: 'expenses.datePresets.lastMonth',
    range: (today) => ({
      from: formatDayString(startOfMonth(today, -1)),
      to: formatDayString(endOfMonth(today, -1)),
    }),
  },
  {
    key: 'thisYear',
    labelKey: 'expenses.datePresets.thisYear',
    range: (today) => ({
      from: formatDayString(new Date(today.getFullYear(), 0, 1)),
      to: formatDayString(new Date(today.getFullYear(), 11, 31)),
    }),
  },
];

/** The trigger's wording: nothing, one day, a closed range, or an open bound. */
function describeRange(
  range: DateRangeValue,
  dateLocale: Locale,
  t: (key: string, options?: Record<string, unknown>) => string,
): string | undefined {
  const { from, to } = range;
  const show = (day: DayString): string =>
    format(parseDay(day)!, 'PP', { locale: dateLocale });
  if (!from && !to) return undefined;
  if (from && to) {
    return from === to
      ? show(from)
      : t('expenses.dateRange.to', { from: show(from), to: show(to) });
  }
  if (from) return t('expenses.dateRange.since', { date: show(from) });
  return t('expenses.dateRange.until', { date: show(to!) });
}

/**
 * The expense book's date filter: a month grid with presets beside it, in range mode. One click picks a single day
 * (the range collapses to that day); a second click extends it into a range. Clicking the selected end again widens
 * it back to a single day, so a mistake needs no reset.
 */
export function DateRangePicker({
  id,
  value,
  onChange,
  disabled = false,
  placeholder,
  locale,
  className,
}: DateRangePickerProps): ReactElement {
  const { t } = useTranslation();
  const { locale: language } = useLocale();
  const dateLocale = locale ?? interfaceDateLocale(language);
  const [open, setOpen] = useState(false);
  // The month the grid shows, until the user pages it. Left unset while closed, so opening always lands on the
  // selection (or today) rather than on wherever the last visit paged to.
  const [pagedMonth, setPagedMonth] = useState<Date | undefined>(undefined);
  // Today, read once per mount: the grid's fallback month must not change between renders.
  // oxlint-disable-next-line react/hook-use-state -- a fixed snapshot, never set again.
  const [today] = useState(() => new Date());
  // A span already filtered by is a range, so that is where the switch starts; a single day or nothing starts on day.
  const [mode, setMode] = useState<PickMode>(() =>
    value.from !== undefined && value.from !== value.to ? 'range' : 'day',
  );
  if (disabled && open) setOpen(false);

  // The calendar works in `Date` values; the book stores plain days.
  const selected = {
    from: parseDay(value.from),
    to: parseDay(value.to),
  };
  const label = describeRange(value, dateLocale, t);

  function commit(from: Date | undefined, to: Date | undefined): void {
    const range = { from: formatDayString(from), to: formatDayString(to) };
    onChange(range.from === undefined && range.to === undefined ? {} : range);
  }

  return (
    <Popover
      open={open && !disabled}
      onOpenChange={(next) => {
        setOpen(next && !disabled);
        if (!next) setPagedMonth(undefined);
      }}
    >
      <PopoverTrigger
        render={
          <Button
            id={id}
            type='button'
            variant='outline'
            disabled={disabled}
            data-empty={label === undefined}
            className={cn(
              'w-full min-w-44 justify-start px-2.5 text-left font-normal data-[empty=true]:text-muted-foreground',
              className,
            )}
          />
        }
      >
        <CalendarIcon aria-hidden='true' data-icon='inline-start' />
        <span className='min-w-0 flex-1 truncate'>
          {label ?? <span>{placeholder ?? t('expenses.dateRange.any')}</span>}
        </span>
        <ChevronDownIcon aria-hidden='true' className='size-4 opacity-60' />
      </PopoverTrigger>
      {/* Explicit background and width: the primitive's own `bg-popover` alone left the panel transparent over the
          table, and its `w-72` clipped two calendars' worth of content. */}
      <PopoverContent
        className='w-auto max-w-[calc(100vw-2rem)] overflow-hidden bg-popover p-0 shadow-lg'
        align='start'
      >
        <div className='flex flex-col sm:flex-row'>
          {/* Presets on the left on a wide screen, above the grid on a phone (mobile.md M4). */}
          <div className='flex shrink-0 flex-row gap-1 overflow-x-auto border-b p-2 sm:w-40 sm:flex-col sm:overflow-visible sm:border-r sm:border-b-0'>
            {PRESETS.map((preset) => {
              const range = preset.range(today);
              const active = range.from === value.from && range.to === value.to;
              return (
                <Button
                  key={preset.key}
                  type='button'
                  variant={active ? 'secondary' : 'ghost'}
                  size='sm'
                  className='justify-start whitespace-nowrap'
                  aria-pressed={active}
                  onClick={() => {
                    onChange(range);
                    setPagedMonth(undefined);
                    setOpen(false);
                  }}
                >
                  {t(preset.labelKey)}
                </Button>
              );
            })}
            <Button
              type='button'
              variant='ghost'
              size='sm'
              className='justify-start whitespace-nowrap sm:mt-auto'
              disabled={!value.from && !value.to}
              onClick={() => onChange({})}
            >
              {t('expenses.dateRange.clear')}
            </Button>
          </div>
          <div>
            {/* Two explicit ways to pick, because a calendar cannot show that a second click means "and this one
                too". Each keeps its own reading of a click. */}
            <div
              role='group'
              aria-label={t('expenses.dateRange.mode')}
              className='flex gap-1 border-b p-2'
            >
              {(['day', 'range'] as const).map((option) => (
                <Button
                  key={option}
                  type='button'
                  size='sm'
                  variant={mode === option ? 'secondary' : 'ghost'}
                  aria-pressed={mode === option}
                  className='flex-1'
                  onClick={() => {
                    if (mode === option) return;
                    setMode(option);
                    // Each mode starts from nothing: a day kept as the range's anchor would silently extend the
                    // previous selection on the first click of the other mode.
                    setPagedMonth(undefined);
                    onChange({});
                  }}
                >
                  {t(`expenses.dateRange.mode_${option}`)}
                </Button>
              ))}
            </div>
            <Calendar
              mode='range'
              autoFocus
              locale={dateLocale}
              components={{ DayButton: FocusedDayButton }}
              selected={selected}
              month={pagedMonth ?? parseDay(value.from ?? value.to) ?? today}
              onMonthChange={setPagedMonth}
              onSelect={(_, triggerDate) => {
                // `range` mode reports `{ from, to }`, and the two modes read a click differently:
                //  - Single day: every click replaces the filter with that one day.
                //  - Date range: the click starts a new span unless one day is already chosen and unfinished, where it
                //    extends that day in either direction. A finished range restarts rather than stretching.
                const clicked = formatDayString(triggerDate);
                if (!clicked) {
                  commit(undefined, undefined);
                  return;
                }
                const day = parseDay(clicked);
                if (mode === 'day') {
                  commit(day, day);
                  return;
                }
                const anchor =
                  value.from !== undefined && value.from === value.to
                    ? value.from
                    : undefined;
                if (!anchor) {
                  commit(day, day);
                  return;
                }
                const [start, end] =
                  clicked < anchor ? [clicked, anchor] : [anchor, clicked];
                commit(parseDay(start), parseDay(end));
              }}
            />
            <p className='border-t px-3 py-2 text-xs text-muted-foreground'>
              {t('expenses.dateRange.hint')}
            </p>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
