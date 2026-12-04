import {
  BUSINESS_MOUNT
} from "./chunk-VAHZ5Q3O.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/shared/reports.js
var USAGE_GROUP_BYS = [
  "agent",
  "person",
  "group",
  "subject",
  "day",
  "model",
  "tool",
  "type"
];
var DEFAULT_CURRENCY = "USD";
var ONLINE_TOOL = "online";
function sameSource(price, usage) {
  if (price.tool !== usage.tool)
    return false;
  return usage.tool === ONLINE_TOOL ? price.modelService !== null && price.modelService === usage.modelService : price.modelService === null;
}
function globToRegExp(glob) {
  const escaped = glob.split("*").map((part) => part.replace(/[.+?^${}()|[\]\\]/gu, "\\$&")).join(".*");
  return new RegExp(`^${escaped}$`, "iu");
}
function specificity(pattern) {
  return pattern.includes("*") ? pattern.replaceAll("*", "").length : Number.MAX_SAFE_INTEGER;
}
function modelNames(model) {
  const names = [model.trim()];
  const slash = names[0].lastIndexOf("/");
  if (slash >= 0)
    names.push(names[0].slice(slash + 1));
  for (const name of [...names]) {
    const bare = name.replace(/\[[^\]]*\]$/u, "").trim();
    if (bare !== name)
      names.push(bare);
  }
  return [...new Set(names.filter(Boolean))];
}
function subscriptionPrice(tool) {
  return {
    id: `subscription:${tool}`,
    tool,
    modelService: null,
    model: "*",
    inputPerM: 0,
    outputPerM: 0,
    cacheReadPerM: 0,
    cacheWritePerM: 0,
    currency: DEFAULT_CURRENCY,
    note: null,
    updatedAt: ""
  };
}
function priceFor(book, usage) {
  if (!usage.model)
    return null;
  if (usage.tool !== ONLINE_TOOL && book.subscriptions.includes(usage.tool))
    return subscriptionPrice(usage.tool);
  const candidates = book.prices.filter((price) => sameSource(price, usage));
  if (usage.tool === ONLINE_TOOL) {
    const model = usage.model.trim().toLowerCase();
    return candidates.find((price) => price.model.trim().toLowerCase() === model) ?? null;
  }
  const names = modelNames(usage.model);
  let best = null;
  let bestScore = -1;
  for (const price of candidates) {
    const pattern = globToRegExp(price.model);
    if (!names.some((name) => pattern.test(name)))
      continue;
    const score = specificity(price.model);
    if (score > bestScore) {
      best = price;
      bestScore = score;
    }
  }
  return best;
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/components/ui/card.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function Card({ className, size = "default", ...props }) {
  return (0, import_jsx_runtime.jsx)("div", { "data-slot": "card", "data-size": size, className: cn("group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-xl bg-card py-(--card-spacing) text-sm text-card-foreground ring-1 ring-foreground/10 [--card-spacing:--spacing(4)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl", className), ...props });
}
function CardHeader({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("div", { "data-slot": "card-header", className: cn("group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)", className), ...props });
}
function CardTitle({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("div", { "data-slot": "card-title", className: cn("font-heading text-base leading-snug font-medium group-data-[size=sm]/card:text-sm", className), ...props });
}
function CardDescription({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("div", { "data-slot": "card-description", className: cn("text-sm text-muted-foreground", className), ...props });
}
function CardAction({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("div", { "data-slot": "card-action", className: cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className), ...props });
}
function CardContent({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("div", { "data-slot": "card-content", className: cn("px-(--card-spacing)", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/pages/usage/model.js
function toDay(date) {
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
function defaultRange(today = /* @__PURE__ */ new Date(), days = 30) {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (days - 1));
  return { from: toDay(start), to: toDay(today) };
}
function readGroup(value) {
  return USAGE_GROUP_BYS.includes(value ?? "") ? value : "agent";
}
function formatAmount(amount, currency, locale) {
  const small = amount !== 0 && Math.abs(amount) < 0.01;
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      minimumFractionDigits: small ? 4 : 2,
      maximumFractionDigits: small ? 4 : 2
    }).format(amount);
  } catch {
    return `${amount.toFixed(small ? 4 : 2)} ${currency}`;
  }
}
function formatCost(costs, locale) {
  const entries = Object.entries(costs ?? {});
  if (entries.length === 0)
    return "—";
  return entries.map(([currency, amount]) => formatAmount(amount, currency, locale)).join(" + ");
}
function formatTokens(value, locale) {
  if (Math.abs(value) < 1e3)
    return new Intl.NumberFormat(locale).format(value);
  return new Intl.NumberFormat(locale, {
    notation: "compact",
    maximumFractionDigits: 1
  }).format(value);
}
var DURATION_UNITS = [
  ["day", 864e5],
  ["hour", 36e5],
  ["minute", 6e4],
  ["second", 1e3]
];
function formatDuration(ms, locale) {
  if (!ms || !Number.isFinite(ms) || ms <= 0)
    return "—";
  const unit = (value, name) => new Intl.NumberFormat(locale, {
    style: "unit",
    unit: name,
    unitDisplay: "short",
    maximumFractionDigits: 0
  }).format(value);
  if (ms < 1e3)
    return unit(Math.round(ms), "millisecond");
  let rest = Math.round(ms / 1e3) * 1e3;
  const parts = [];
  for (const [name, size] of DURATION_UNITS) {
    if (parts.length === 2)
      break;
    const count = Math.floor(rest / size);
    rest -= count * size;
    if (count > 0)
      parts.push(unit(count, name));
    else if (parts.length > 0)
      break;
  }
  return parts.join(" ");
}
var RANGE_PRESETS = [
  "last7",
  "last30",
  "thisMonth",
  "lastMonth",
  "last90"
];
function presetRange(preset, today = /* @__PURE__ */ new Date()) {
  const year = today.getFullYear();
  const month = today.getMonth();
  switch (preset) {
    case "last7":
      return defaultRange(today, 7);
    case "last30":
      return defaultRange(today, 30);
    case "last90":
      return defaultRange(today, 90);
    case "thisMonth":
      return { from: toDay(new Date(year, month, 1)), to: toDay(today) };
    case "lastMonth":
      return {
        from: toDay(new Date(year, month - 1, 1)),
        to: toDay(new Date(year, month, 0))
      };
  }
}
function fromDay(day) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day);
  if (!match)
    return void 0;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return Number.isNaN(date.getTime()) ? void 0 : date;
}
function formatDayRange(from, to, locale) {
  const start = fromDay(from);
  const end = fromDay(to);
  if (!start || !end)
    return `${from} – ${to}`;
  const full = new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
  if (from === to)
    return full.format(start);
  const short = new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric"
  });
  const sameYear = start.getFullYear() === end.getFullYear();
  return `${full.format(start)} – ${(sameYear ? short : full).format(end)}`;
}
function rowLink(groupBy, key, subjects, agentLink = BUSINESS_MOUNT.agentLink) {
  var _a, _b;
  if (!key)
    return null;
  const fill = (path, id) => path ? path.replace("{id}", encodeURIComponent(id)) : null;
  switch (groupBy) {
    case "agent":
      return agentLink(key);
    case "group":
      return fill((_a = subjects.find((subject) => subject.groupPath)) == null ? void 0 : _a.groupPath, key);
    case "subject": {
      const at = key.indexOf(":");
      if (at < 0)
        return null;
      const kind = key.slice(0, at);
      return fill((_b = subjects.find((subject) => subject.kind === kind)) == null ? void 0 : _b.path, key.slice(at + 1));
    }
    default:
      return null;
  }
}
var STACKED_GROUP_BYS = ["agent", "model"];
var CHART_TOP = 5;
function rangeDays(from, to) {
  const days = [];
  const end = Date.parse(`${to}T00:00:00Z`);
  for (let at = Date.parse(`${from}T00:00:00Z`); at <= end && days.length <= 366; at += 864e5)
    days.push(new Date(at).toISOString().slice(0, 10));
  return days;
}
function chartCurrency(costs) {
  var _a;
  const entries = Object.entries(costs ?? {}).sort(([, a], [, b]) => b - a);
  return ((_a = entries[0]) == null ? void 0 : _a[0]) ?? null;
}
function usageChart(report, metric, top = CHART_TOP) {
  const currency = chartCurrency(report.totals.cost);
  const value = (cell) => {
    var _a;
    return metric === "tokens" ? cell.inputTokens + cell.outputTokens + cell.cacheReadTokens + cell.cacheWriteTokens : currency ? ((_a = cell.cost) == null ? void 0 : _a[currency]) ?? 0 : 0;
  };
  const stacked = report.daily.some((point) => point.series);
  const keys = report.rows.map((row) => row.key);
  const shown = !stacked ? [] : keys.length <= top + 1 ? keys : keys.slice(0, top);
  const idOf = new Map(shown.map((key, index) => [key, `s${index}`]));
  const series = !stacked ? [{ id: "total" }] : [
    ...shown.map((key, index) => ({ id: `s${index}`, key })),
    ...keys.length > shown.length ? [{ id: "other" }] : []
  ];
  const byDay = new Map(report.daily.map((point) => [point.day, point]));
  const points = rangeDays(report.from, report.to).map((day) => {
    const point = { day };
    for (const one of series)
      point[one.id] = 0;
    const daily = byDay.get(day);
    if (!daily)
      return point;
    if (!stacked)
      point.total = value(daily);
    else
      for (const cell of daily.series ?? []) {
        const id = idOf.get(cell.key) ?? "other";
        point[id] = Number(point[id] ?? 0) + value(cell);
      }
    return point;
  });
  return { currency, series, points };
}

export {
  USAGE_GROUP_BYS,
  ONLINE_TOOL,
  priceFor,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
  toDay,
  defaultRange,
  readGroup,
  formatAmount,
  formatCost,
  formatTokens,
  formatDuration,
  RANGE_PRESETS,
  presetRange,
  fromDay,
  formatDayRange,
  rowLink,
  STACKED_GROUP_BYS,
  usageChart
};
//# sourceMappingURL=chunk-UWD2XZPK.js.map
