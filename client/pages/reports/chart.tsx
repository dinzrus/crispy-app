import type { EChartsOption } from 'echarts';
import ReactECharts from 'echarts-for-react';
import { useEffect, useMemo, useState, type ReactElement } from 'react';
import { useTranslation } from '@nocobase/i18n/client';

import { formatAmount } from '../expenses/format.js';
import { formatCompactAmount } from './format.js';
import type { ReportDisplayRow } from './types.js';

interface ChartPalette {
  readonly colors: readonly string[];
  readonly foreground: string;
  readonly muted: string;
  readonly card: string;
  readonly border: string;
}

/** The chart still draws when the theme stylesheet is not loaded, as in a test or before first paint. */
const FALLBACK_PALETTE: ChartPalette = {
  colors: ['#e76f51', '#2a9d8f', '#264653', '#e9c46a', '#f4a261'],
  foreground: '#1f2937',
  muted: '#6b7280',
  card: '#ffffff',
  border: '#e5e7eb',
};

/**
 * ECharts renders CSS colors but cannot derive its hover state from `oklch()`, which is how the theme states them; the
 * series then vanishes on hover. Convert every token to sRGB once, through a canvas pixel, so emphasis keeps working.
 */
function chartColor(value: string, fallback: string): string {
  if (!value) return fallback;
  if (/^#|^rgb/iu.test(value)) return value;
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    const context = canvas.getContext('2d');
    if (!context) return fallback;
    context.fillStyle = value;
    context.fillRect(0, 0, 1, 1);
    const [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data;
    const opacity = Math.round((alpha / 255) * 1000) / 1000;
    return opacity === 1
      ? `rgb(${red}, ${green}, ${blue})`
      : `rgba(${red}, ${green}, ${blue}, ${opacity})`;
  } catch {
    return fallback;
  }
}

function readPalette(): ChartPalette {
  if (typeof window === 'undefined') return FALLBACK_PALETTE;
  const styles = getComputedStyle(document.documentElement);
  const value = (name: string, fallback: string): string =>
    styles.getPropertyValue(name).trim() || fallback;
  return {
    colors: [1, 2, 3, 4, 5].map((index) =>
      chartColor(
        value(`--chart-${index}`, FALLBACK_PALETTE.colors[index - 1]),
        FALLBACK_PALETTE.colors[index - 1],
      ),
    ),
    foreground: chartColor(
      value('--foreground', FALLBACK_PALETTE.foreground),
      FALLBACK_PALETTE.foreground,
    ),
    muted: chartColor(
      value('--muted-foreground', FALLBACK_PALETTE.muted),
      FALLBACK_PALETTE.muted,
    ),
    card: chartColor(
      value('--card', FALLBACK_PALETTE.card),
      FALLBACK_PALETTE.card,
    ),
    border: chartColor(
      value('--border', FALLBACK_PALETTE.border),
      FALLBACK_PALETTE.border,
    ),
  };
}

/** Re-read the tokens when the light/dark class or the theme preset on `<html>` changes. */
function useChartPalette(): ChartPalette {
  const [palette, setPalette] = useState(readPalette);
  useEffect(() => {
    const update = () => setPalette(readPalette());
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme'],
    });
    return () => observer.disconnect();
  }, []);
  return palette;
}

export interface ReportChartProps {
  readonly kind: 'category' | 'month' | 'vendor';
  readonly rows: readonly ReportDisplayRow[];
  readonly locale: string;
}

export function ReportChart({
  kind,
  rows,
  locale,
}: ReportChartProps): ReactElement {
  const { t } = useTranslation();
  const palette = useChartPalette();

  const chartRows = useMemo(() => {
    if (kind === 'month') return rows.slice(-12);
    const sorted = [...rows].sort(
      (left, right) => Number(right.total) - Number(left.total),
    );
    return kind === 'vendor' ? sorted.slice(0, 10) : sorted;
  }, [kind, rows]);

  const option = useMemo<EChartsOption>(() => {
    const labels = chartRows.map((row) => row.label);
    const values = chartRows.map((row) => Number(row.total));
    const valueAxis = {
      type: 'value' as const,
      axisLabel: {
        color: palette.muted,
        formatter: (value: number) =>
          formatCompactAmount(String(value), locale),
      },
      splitLine: { lineStyle: { color: palette.border } },
      axisLine: { show: false },
      axisTick: { show: false },
    };
    const categoryAxis = {
      type: 'category' as const,
      data: labels,
      axisLabel: {
        color: palette.foreground,
        width: 128,
        overflow: 'truncate' as const,
      },
      axisLine: { lineStyle: { color: palette.border } },
      axisTick: { show: false },
    };
    return {
      backgroundColor: 'transparent',
      animationDuration: 300,
      grid: { top: 16, right: 28, bottom: 8, left: 8, containLabel: true },
      tooltip: {
        trigger: kind === 'month' ? 'axis' : 'item',
        backgroundColor: palette.card,
        borderColor: palette.border,
        textStyle: { color: palette.foreground, fontSize: 12 },
        valueFormatter: (value) => formatAmount(String(value ?? '0'), locale),
      },
      xAxis:
        kind === 'month'
          ? {
              ...categoryAxis,
              axisLabel: { ...categoryAxis.axisLabel, width: undefined },
            }
          : valueAxis,
      yAxis:
        kind === 'month'
          ? valueAxis
          : { ...categoryAxis, inverse: true, axisLine: { show: false } },
      series:
        kind === 'month'
          ? [
              {
                type: 'line',
                name: t('reports.columns.total'),
                data: values,
                smooth: true,
                symbol: 'circle',
                symbolSize: 7,
                lineStyle: { width: 2, color: palette.colors[0] },
                itemStyle: { color: palette.colors[0] },
                areaStyle: { color: palette.colors[0], opacity: 0.12 },
              },
            ]
          : [
              {
                type: 'bar',
                name: t('reports.columns.total'),
                data: values.map((value, index) => ({
                  value,
                  itemStyle: {
                    color: palette.colors[index % palette.colors.length],
                    borderRadius: [0, 4, 4, 0],
                  },
                })),
                barMaxWidth: 24,
              },
            ],
    };
  }, [chartRows, kind, locale, palette, t]);

  const height =
    kind === 'month' ? 300 : Math.max(260, chartRows.length * 36 + 80);

  return (
    <div
      data-slot='chart'
      role='img'
      aria-label={t('reports.chart.aria')}
      className='w-full'
    >
      <ReactECharts
        option={option}
        style={{ height, width: '100%' }}
        opts={{ renderer: 'canvas' }}
        notMerge
        lazyUpdate
      />
    </div>
  );
}
