import {
  useLocale
} from "./chunk-JDB2SGBJ.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/lib/format.js
var import_react = __toESM(require_react(), 1);
var UNITS = [
  ["year", 365 * 24 * 3600],
  ["month", 30 * 24 * 3600],
  ["week", 7 * 24 * 3600],
  ["day", 24 * 3600],
  ["hour", 3600],
  ["minute", 60],
  ["second", 1]
];
function parse(iso) {
  if (!iso)
    return null;
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? null : date;
}
function useFormatters() {
  const { locale } = useLocale();
  return (0, import_react.useMemo)(() => {
    const dateTime = new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "short"
    });
    const time = new Intl.DateTimeFormat(locale, { timeStyle: "medium" });
    const relative = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
    return {
      dateTime: (iso) => {
        const date = parse(iso);
        return date ? dateTime.format(date) : "—";
      },
      time: (iso) => {
        const date = parse(iso);
        return date ? time.format(date) : "—";
      },
      relative: (iso) => {
        const date = parse(iso);
        if (!date)
          return "—";
        const seconds = Math.round((date.getTime() - Date.now()) / 1e3);
        for (const [unit, size] of UNITS)
          if (Math.abs(seconds) >= size || unit === "second")
            return relative.format(Math.round(seconds / size), unit);
        return "—";
      }
    };
  }, [locale]);
}
function durationText(from, to) {
  const start = parse(from);
  const end = parse(to);
  if (!start || !end)
    return null;
  const total = Math.max(0, Math.round((end.getTime() - start.getTime()) / 1e3));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor(total % 3600 / 60);
  const seconds = total % 60;
  if (hours > 0)
    return `${hours}h ${String(minutes).padStart(2, "0")}m`;
  if (minutes > 0)
    return `${minutes}m ${String(seconds).padStart(2, "0")}s`;
  return `${seconds}s`;
}
function compactDateTime(iso, locale, now = Date.now()) {
  const date = new Date(iso);
  if (!Number.isFinite(date.getTime()))
    return "—";
  const time = new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(date);
  return date.toDateString() === new Date(now).toDateString() ? time : `${new Intl.DateTimeFormat(locale, { month: "short", day: "numeric" }).format(date)} ${time}`;
}
function quotaWindowLabel(window) {
  var _a;
  const minutes = (_a = /^([1-9]\d*)m$/.exec(window)) == null ? void 0 : _a[1];
  if (minutes) {
    const duration = Number(minutes);
    if (Number.isSafeInteger(duration)) {
      if (duration % 1440 === 0)
        return `${duration / 1440}d`;
      if (duration % 60 === 0)
        return `${duration / 60}h`;
    }
  }
  return {
    five_hour: "5h",
    seven_day: "7d",
    seven_day_opus: "7d · Opus",
    seven_day_sonnet: "7d · Sonnet",
    seven_day_overage_included: "7d · Fable"
  }[window] ?? window;
}

export {
  useFormatters,
  durationText,
  compactDateTime,
  quotaWindowLabel
};
//# sourceMappingURL=chunk-XWICTW5Q.js.map
