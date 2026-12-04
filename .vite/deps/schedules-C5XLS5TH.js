import {
  index_parts_exports as index_parts_exports3
} from "./chunk-Y447CCHF.js";
import {
  index_parts_exports as index_parts_exports5
} from "./chunk-7HUN26NV.js";
import {
  index_parts_exports
} from "./chunk-4ECSGUJR.js";
import "./chunk-BOCVUING.js";
import "./chunk-DEUVDA5S.js";
import "./chunk-IBOS5OVG.js";
import {
  SCHEDULER_SETTINGS
} from "./chunk-GPTO7VTM.js";
import {
  index_parts_exports as index_parts_exports2
} from "./chunk-2X2NIWCL.js";
import {
  Input
} from "./chunk-2BD7M7UY.js";
import "./chunk-GOXAOSQH.js";
import "./chunk-L26RKDKD.js";
import "./chunk-JPU6OTG4.js";
import {
  index_parts_exports as index_parts_exports4
} from "./chunk-77MR5EQN.js";
import "./chunk-2Y4YY6PP.js";
import "./chunk-NODYUJX3.js";
import "./chunk-ZVW3UY4E.js";
import "./chunk-4TROLXU5.js";
import "./chunk-AA7ZCIPW.js";
import "./chunk-ZEFR6O4P.js";
import "./chunk-LKK4IDOI.js";
import "./chunk-46SCIE4L.js";
import "./chunk-2JVJMQZO.js";
import "./chunk-3FPHE4II.js";
import "./chunk-5Q3KG4YV.js";
import {
  useCan
} from "./chunk-GEU5ZPXO.js";
import "./chunk-ZG3RMIH5.js";
import "./chunk-XTU7SWA5.js";
import "./chunk-XW36FZX7.js";
import "./chunk-AASDBMAI.js";
import "./chunk-3EGH5Q6J.js";
import "./chunk-FDUMYB4X.js";
import "./chunk-YKAMWMJJ.js";
import "./chunk-YID3WGYT.js";
import "./chunk-GAIP74ZH.js";
import "./chunk-K7EEFBYZ.js";
import "./chunk-EEA3677S.js";
import {
  Button
} from "./chunk-CVDRQ7NQ.js";
import {
  cva
} from "./chunk-TZX5Q67L.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import "./chunk-NLKZUZEC.js";
import "./chunk-OW2RBYZA.js";
import "./chunk-YKQCI5MW.js";
import "./chunk-Y4YCJFYT.js";
import "./chunk-TIW5G2LZ.js";
import "./chunk-3GCBF4TM.js";
import "./chunk-YNMB35EM.js";
import "./chunk-4UHXERBE.js";
import "./chunk-3F5WKFPA.js";
import "./chunk-W6Y7MVLX.js";
import "./chunk-2QL3ZOJ5.js";
import "./chunk-QSZXY45J.js";
import "./chunk-A24SJTFL.js";
import "./chunk-TTCQWARG.js";
import "./chunk-5KZEB4BS.js";
import "./chunk-MVBGH4SV.js";
import "./chunk-BHHZZKQF.js";
import "./chunk-2P42ZE4E.js";
import "./chunk-NO52MULA.js";
import "./chunk-F6L64VRL.js";
import "./chunk-XUQURBZE.js";
import "./chunk-KBOLBU3X.js";
import {
  ArrowLeft,
  CalendarClock,
  Check,
  ChevronRight,
  CircleCheck,
  Copy,
  Info,
  Search,
  TriangleAlert,
  X
} from "./chunk-LTCDQ2QN.js";
import {
  copyText,
  useApiClient,
  useToaster
} from "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import {
  useSearchParams
} from "./chunk-62XVRVAV.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import "./chunk-2TJ5XQQR.js";
import "./chunk-5PPJBEGS.js";
import "./chunk-YXE6DXVM.js";
import {
  useLocale,
  useTranslation
} from "./chunk-JDB2SGBJ.js";
import "./chunk-Y2MOJ5G5.js";
import "./chunk-PGNBNOZM.js";
import "./chunk-RTXMUGAR.js";
import "./chunk-2PVH5CB2.js";
import "./chunk-MN5O5DO6.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/pages/schedules/index.js
var import_jsx_runtime19 = __toESM(require_jsx_runtime(), 1);
var import_react9 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/components/ui/tabs.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function Tabs({ className, orientation = "horizontal", ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Root, { "data-slot": "tabs", "data-orientation": orientation, className: cn("group/tabs flex gap-2 data-horizontal:flex-col", className), ...props });
}
var tabsListVariantsBase = cva("group/tabs-list inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-foreground group-data-horizontal/tabs:h-8 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col data-[variant=line]:rounded-none", {
  variants: {
    variant: {
      default: "bg-muted",
      line: "gap-1 bg-transparent"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});
function tabsListVariants(props) {
  return tabsListVariantsBase(props);
}
function TabsList({ className, variant = "default", ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.List, { "data-slot": "tabs-list", "data-variant": variant, className: cn(tabsListVariants({ variant }), className), ...props });
}
function TabsTrigger({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Tab, { "data-slot": "tabs-trigger", className: cn("relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-1.5 py-0.5 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 aria-disabled:pointer-events-none aria-disabled:opacity-50 dark:text-muted-foreground dark:hover:text-foreground group-data-[variant=default]/tabs-list:data-active:shadow-sm group-data-[variant=line]/tabs-list:data-active:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent", "data-active:bg-background data-active:text-foreground dark:data-active:border-input dark:data-active:bg-input/30 dark:data-active:text-foreground", "after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100", className), ...props });
}
function TabsContent({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Panel, { "data-slot": "tabs-content", className: cn("flex-1 text-sm outline-none", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/lib/api.js
var import_react = __toESM(require_react(), 1);
var PAGE_SIZE = 100;
function useSchedulerApi() {
  const client = useApiClient();
  return (0, import_react.useMemo)(() => {
    const list = async (path, query) => {
      const response = await client.request({
        path: `scheduler/${path}`,
        query
      });
      return response;
    };
    return {
      async listSchedules() {
        const schedules = [];
        let jobs;
        for (let page = 1; ; page += 1) {
          const response = await list("schedules", { page, pageSize: PAGE_SIZE });
          schedules.push(...response.data);
          jobs ?? (jobs = response.meta.jobs);
          if (response.data.length === 0 || schedules.length >= response.meta.total)
            break;
        }
        return { schedules, ...jobs ? { jobs } : {} };
      },
      async getSchedule(id) {
        const response = await client.request({
          path: `scheduler/schedules/${encodeURIComponent(id)}`
        });
        return response.data;
      },
      async listScheduleOccurrences(id, pageToken) {
        const response = await list(`schedules/${encodeURIComponent(id)}/occurrences`, { pageSize: 20, pageToken });
        return pageOf(response);
      },
      async listOccurrences(filters, pageToken) {
        const response = await list("occurrences", {
          pageSize: 20,
          pageToken,
          scheduleId: filters.scheduleId,
          status: filters.statuses,
          from: filters.from,
          to: filters.to
        });
        return pageOf(response);
      },
      async setEnabled(id, enabled) {
        const response = await client.request({
          path: `scheduler/schedules/${encodeURIComponent(id)}/${enabled ? "enable" : "disable"}`,
          method: "POST"
        });
        return response.data;
      }
    };
  }, [client]);
}
function pageOf(response) {
  var _a;
  return {
    items: response.data,
    ...((_a = response.meta) == null ? void 0 : _a.nextPageToken) ? { nextPageToken: response.meta.nextPageToken } : {}
  };
}
function useLoad(load, key) {
  const [tick, setTick] = (0, import_react.useState)(0);
  const [state, setState] = (0, import_react.useState)({ token: "" });
  const fetchLatest = (0, import_react.useEffectEvent)(() => load());
  const token = `${key}#${tick}`;
  (0, import_react.useEffect)(() => {
    let active = true;
    fetchLatest().then((data) => {
      if (active)
        setState({ token, data });
    }, (reason) => {
      if (active)
        setState((previous) => ({
          token,
          data: previous.data,
          error: reason ?? new Error("Request failed.")
        }));
    });
    return () => {
      active = false;
    };
  }, [token]);
  const reload = (0, import_react.useCallback)(() => setTick((value) => value + 1), []);
  return {
    data: state.data,
    error: state.token === token ? state.error : void 0,
    loading: state.token !== token,
    reload
  };
}
function usePagedOccurrences(load, key) {
  const [state, setState] = (0, import_react.useState)({ key: "", items: [], loading: true });
  const [tick, setTick] = (0, import_react.useState)(0);
  const loadRef = (0, import_react.useRef)(load);
  (0, import_react.useEffect)(() => {
    loadRef.current = load;
  });
  const token = `${key}#${tick}`;
  const received = (current2, page, previous) => ({
    key: current2,
    items: [...previous, ...page.items],
    loading: false,
    ...page.nextPageToken ? { nextPageToken: page.nextPageToken } : {}
  });
  (0, import_react.useEffect)(() => {
    let active = true;
    loadRef.current().then((page) => {
      if (active)
        setState(received(token, page, []));
    }, (error) => {
      if (active)
        setState({ key: token, items: [], loading: false, error });
    });
    return () => {
      active = false;
    };
  }, [token]);
  const current = state.key === token;
  const more = () => {
    const next = state.nextPageToken;
    if (!current || !next || state.loading)
      return;
    setState((previous) => ({ ...previous, loading: true }));
    loadRef.current(next).then((page) => setState((previous) => previous.key === token ? received(token, page, previous.items) : previous), (error) => setState((previous) => previous.key === token ? { ...previous, loading: false, error } : previous));
  };
  return {
    items: current ? state.items : [],
    loading: !current || state.loading,
    error: current ? state.error : void 0,
    hasMore: current && state.nextPageToken !== void 0,
    more,
    reload: () => setTick((value) => value + 1)
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/lib/i18n.js
var NAMESPACE = "@nocobase/app-plugin-scheduler";
function useSchedulerTranslation() {
  return useTranslation(NAMESPACE);
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/pages/schedules/config-tab.js
var import_jsx_runtime7 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/components/ui/alert.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var alertVariantsBase = cva("group/alert relative grid w-full gap-0.5 rounded-lg border px-2.5 py-2 text-left text-sm has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pr-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4", {
  variants: {
    variant: {
      default: "bg-card text-card-foreground",
      destructive: "bg-card text-destructive *:data-[slot=alert-description]:text-destructive/90 *:[svg]:text-current"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});
function alertVariants(props) {
  return alertVariantsBase(props);
}
function Alert({ className, variant, ...props }) {
  return (0, import_jsx_runtime2.jsx)("div", { "data-slot": "alert", role: "alert", className: cn(alertVariants({ variant }), className), ...props });
}
function AlertTitle({ className, ...props }) {
  return (0, import_jsx_runtime2.jsx)("div", { "data-slot": "alert-title", className: cn("font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground", className), ...props });
}
function AlertDescription({ className, ...props }) {
  return (0, import_jsx_runtime2.jsx)("div", { "data-slot": "alert-description", className: cn("text-sm text-balance text-muted-foreground md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/components/ui/collapsible.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
function Collapsible({ ...props }) {
  return (0, import_jsx_runtime3.jsx)(index_parts_exports4.Root, { "data-slot": "collapsible", ...props });
}
function CollapsibleTrigger({ ...props }) {
  return (0, import_jsx_runtime3.jsx)(index_parts_exports4.Trigger, { "data-slot": "collapsible-trigger", ...props });
}
function CollapsibleContent({ ...props }) {
  return (0, import_jsx_runtime3.jsx)(index_parts_exports4.Panel, { "data-slot": "collapsible-content", ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/components/ui/table.js
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
function Table({ className, ...props }) {
  return (0, import_jsx_runtime4.jsx)("div", { "data-slot": "table-container", className: "relative w-full overflow-x-auto", children: (0, import_jsx_runtime4.jsx)("table", { "data-slot": "table", className: cn("w-full caption-bottom text-sm", className), ...props }) });
}
function TableHeader({ className, ...props }) {
  return (0, import_jsx_runtime4.jsx)("thead", { "data-slot": "table-header", className: cn("[&_tr]:border-b", className), ...props });
}
function TableBody({ className, ...props }) {
  return (0, import_jsx_runtime4.jsx)("tbody", { "data-slot": "table-body", className: cn("[&_tr:last-child]:border-0", className), ...props });
}
function TableRow({ className, ...props }) {
  return (0, import_jsx_runtime4.jsx)("tr", { "data-slot": "table-row", className: cn("border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted", className), ...props });
}
function TableHead({ className, ...props }) {
  return (0, import_jsx_runtime4.jsx)("th", { "data-slot": "table-head", className: cn("h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0", className), ...props });
}
function TableCell({ className, ...props }) {
  return (0, import_jsx_runtime4.jsx)("td", { "data-slot": "table-cell", className: cn("p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/lib/format.js
var NUMBER = /^\d{1,2}$/u;
function clock(hour, minute) {
  return `${hour.padStart(2, "0")}:${minute.padStart(2, "0")}`;
}
function weekdayName(day, locale) {
  return new Intl.DateTimeFormat(locale || "en-US", {
    weekday: "long",
    timeZone: "UTC"
  }).format(new Date(Date.UTC(2023, 0, 1 + day % 7)));
}
var CRONSTRUE_REGIONAL = /* @__PURE__ */ new Set(["zh_CN", "zh_TW", "pt_BR", "pt_PT"]);
function cronstrueLocale(locale) {
  const [language = "en", region] = (locale || "en").split(/[-_]/u);
  const regional = region ? `${language}_${region.toUpperCase()}` : "";
  return CRONSTRUE_REGIONAL.has(regional) ? regional : language;
}
function describeCron(cron, t, locale, describer) {
  return describeCommonCron(cron, t, locale) ?? describeAnyCron(cron, locale, describer) ?? cron;
}
function isCommonCron(cron) {
  return describeCommonCron(cron, (key) => key, "en-US") !== void 0;
}
function describeAnyCron(cron, locale, describer) {
  if (!describer)
    return void 0;
  try {
    return describer.toString(cron, {
      locale: cronstrueLocale(locale),
      use24HourTimeFormat: true,
      throwExceptionOnParseError: true
    });
  } catch {
    return void 0;
  }
}
function describeCommonCron(cron, t, locale) {
  var _a, _b;
  const fields = cron.trim().split(/\s+/u);
  if (fields.length === 5) {
    const [minute = "", hour = "", day = "", month = "", weekday = ""] = fields;
    const everyDay = day === "*" && month === "*";
    if (everyDay && weekday === "*") {
      if (hour === "*") {
        if (minute === "*")
          return t("cron.everyMinute");
        const step = (_a = /^\*\/(\d+)$/u.exec(minute)) == null ? void 0 : _a[1];
        if (step)
          return t("cron.everyMinutes", { count: Number(step) });
        if (NUMBER.test(minute))
          return t("cron.everyHour", { minute: minute.padStart(2, "0") });
      }
      const hours = (_b = /^\*\/(\d+)$/u.exec(hour)) == null ? void 0 : _b[1];
      if (hours && minute === "0")
        return t("cron.everyHours", { count: Number(hours) });
      if (NUMBER.test(hour) && NUMBER.test(minute))
        return t("cron.daily", { time: clock(hour, minute) });
    }
    if (NUMBER.test(hour) && NUMBER.test(minute)) {
      const time = clock(hour, minute);
      if (everyDay && weekday === "1-5")
        return t("cron.weekdays", { time });
      if (everyDay && /^[0-7]$/u.test(weekday))
        return t("cron.weekly", {
          day: weekdayName(Number(weekday), locale),
          time
        });
      if (NUMBER.test(day) && month === "*" && weekday === "*")
        return t("cron.monthly", { day: Number(day), time });
    }
  }
  return void 0;
}
function sameDay(left, right) {
  return left.getFullYear() === right.getFullYear() && left.getMonth() === right.getMonth() && left.getDate() === right.getDate();
}
function formatTime(iso, locale, now = /* @__PURE__ */ new Date(), seconds = false) {
  if (!iso)
    return void 0;
  const value = new Date(iso);
  if (Number.isNaN(value.getTime()))
    return void 0;
  const time = {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    ...seconds ? { second: "2-digit" } : {}
  };
  const options = sameDay(value, now) ? time : value.getFullYear() === now.getFullYear() ? { month: "short", day: "numeric", ...time } : { year: "numeric", month: "short", day: "numeric", ...time };
  return new Intl.DateTimeFormat(locale || "en-US", options).format(value);
}
function formatFullTime(iso, locale) {
  if (!iso)
    return void 0;
  const value = new Date(iso);
  if (Number.isNaN(value.getTime()))
    return void 0;
  return new Intl.DateTimeFormat(locale || "en-US", {
    dateStyle: "medium",
    timeStyle: "medium"
  }).format(value);
}
function formatDuration(milliseconds, locale) {
  if (!Number.isFinite(milliseconds) || milliseconds < 0)
    return void 0;
  const units = [
    ["day", 864e5],
    ["hour", 36e5],
    ["minute", 6e4],
    ["second", 1e3]
  ];
  for (const [unit, size] of units) {
    if (milliseconds >= size)
      return new Intl.NumberFormat(locale || "en-US", {
        style: "unit",
        unit,
        unitDisplay: "short",
        maximumFractionDigits: 1
      }).format(milliseconds / size);
  }
  return new Intl.NumberFormat(locale || "en-US", {
    style: "unit",
    unit: "millisecond",
    unitDisplay: "short"
  }).format(milliseconds);
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/pages/schedules/parts.js
var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1);
var import_react2 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/components/ui/button.js
var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
var buttonVariantsBase = cva("group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", {
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground hover:bg-primary/80",
      outline: "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
      secondary: "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
      ghost: "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
      destructive: "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
      link: "text-primary underline-offset-4 hover:underline"
    },
    size: {
      default: "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
      sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-sm in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
      lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      icon: "size-8",
      "icon-xs": "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
      "icon-sm": "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
      "icon-lg": "size-9"
    }
  },
  defaultVariants: {
    variant: "default",
    size: "default"
  }
});
function buttonVariants(props) {
  return buttonVariantsBase(props);
}
function Button2({ className, variant = "default", size = "default", ...props }) {
  return (0, import_jsx_runtime5.jsx)(Button, { "data-slot": "button", className: cn(buttonVariants({ variant, size, className })), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/lib/schedule-state.js
function scheduleState(schedule) {
  if (schedule.lifecycleState === "inactive")
    return "removed";
  if (!schedule.enabled)
    return "paused";
  if (schedule.targetState !== "ready")
    return "unavailable";
  return "running";
}
var LONG_WAIT_MS = 60 * 60 * 1e3;
var UNFINISHED = /* @__PURE__ */ new Set(["pending", "running", "waiting"]);
var FAILED = /* @__PURE__ */ new Set(["failed", "timed_out"]);
function attentionOf(schedule, now) {
  var _a;
  const state = scheduleState(schedule);
  if (state === "removed" || state === "paused")
    return void 0;
  if (state === "unavailable")
    return { kind: "target", schedule };
  const status = (_a = schedule.lastRun) == null ? void 0 : _a.status;
  if (!status)
    return void 0;
  if (FAILED.has(status))
    return { kind: "failed", schedule };
  if (UNFINISHED.has(status) && schedule.lastRunAt !== void 0 && now - Date.parse(schedule.lastRunAt) > LONG_WAIT_MS)
    return { kind: "waiting", schedule };
  return void 0;
}
var RESULT_GROUPS = {
  all: [],
  failed: ["failed", "timed_out"],
  waiting: ["pending", "running", "waiting"],
  skipped: ["skipped"],
  succeeded: ["succeeded"]
};
function statusTone(status) {
  switch (status) {
    case "succeeded":
      return "success";
    case "failed":
    case "timed_out":
      return "danger";
    case "waiting":
      return "warning";
    case "running":
    case "pending":
      return "info";
    default:
      return "muted";
  }
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/pages/schedules/parts.js
var TONES = {
  success: "bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300",
  danger: "bg-destructive/10 text-destructive dark:bg-destructive/20",
  warning: "bg-amber-500/10 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
  info: "bg-sky-500/10 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300",
  muted: "bg-muted text-muted-foreground"
};
function Tag({ tone, dot = false, children, className }) {
  return (0, import_jsx_runtime6.jsxs)("span", { className: cn("inline-flex h-5 shrink-0 items-center gap-1 rounded-md px-1.5 text-xs font-medium whitespace-nowrap", TONES[tone], className), children: [dot ? (0, import_jsx_runtime6.jsx)("span", { className: "size-1.5 rounded-full bg-current" }) : null, children] });
}
function StatusTag({ status }) {
  const { t } = useSchedulerTranslation();
  return (0, import_jsx_runtime6.jsx)(Tag, { tone: statusTone(status), children: t(`status.${status}`) });
}
var STATE_TONES = {
  running: "success",
  paused: "muted",
  unavailable: "danger",
  removed: "muted"
};
function StateTag({ schedule }) {
  const { t } = useSchedulerTranslation();
  const state = scheduleState(schedule);
  return (0, import_jsx_runtime6.jsx)(Tag, { tone: STATE_TONES[state], dot: state === "running", children: t(`state.${state}`) });
}
function Code({ children, className }) {
  return (0, import_jsx_runtime6.jsx)("code", { className: cn("rounded bg-muted px-1 py-0.5 font-mono text-xs [overflow-wrap:anywhere] text-muted-foreground", className), children });
}
function Rich({ text }) {
  const parts = text.split(/`([^`]+)`/u);
  return (0, import_jsx_runtime6.jsx)(import_jsx_runtime6.Fragment, { children: parts.map((part, index) => index % 2 === 1 ? (0, import_jsx_runtime6.jsx)(Code, { children: part }, index) : part) });
}
function Notes({ items }) {
  return (0, import_jsx_runtime6.jsx)("ul", { className: "space-y-1 text-xs text-muted-foreground", children: items.map((item) => (0, import_jsx_runtime6.jsxs)("li", { className: "flex gap-1.5", children: [(0, import_jsx_runtime6.jsx)("span", { "aria-hidden": true, children: "·" }), (0, import_jsx_runtime6.jsx)("span", { children: (0, import_jsx_runtime6.jsx)(Rich, { text: item }) })] }, item)) });
}
function LoadError({ title, error, onRetry }) {
  const { t } = useSchedulerTranslation();
  return (0, import_jsx_runtime6.jsxs)(Alert, { variant: "destructive", children: [(0, import_jsx_runtime6.jsx)(AlertTitle, { children: title }), (0, import_jsx_runtime6.jsxs)(AlertDescription, { className: "flex flex-wrap items-center gap-2", children: [(0, import_jsx_runtime6.jsx)("span", { children: error instanceof Error ? error.message : String(error) }), (0, import_jsx_runtime6.jsx)(Button2, { size: "sm", variant: "outline", onClick: onRetry, children: t("page.retry") })] })] });
}
function CommandBlock({ command }) {
  const { t } = useSchedulerTranslation();
  const [copied, setCopied] = (0, import_react2.useState)(false);
  return (0, import_jsx_runtime6.jsxs)("div", { className: "flex items-center gap-2 rounded-lg bg-zinc-900 px-3 py-2.5 text-zinc-50 dark:bg-zinc-800", children: [(0, import_jsx_runtime6.jsx)("code", { className: "min-w-0 flex-1 overflow-x-auto font-mono text-xs whitespace-nowrap sm:text-sm", children: command }), (0, import_jsx_runtime6.jsxs)(Button2, { size: "sm", variant: "secondary", onClick: () => {
    void copyText(command).then((done) => {
      if (!done)
        return;
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    });
  }, children: [copied ? (0, import_jsx_runtime6.jsx)(Check, {}) : (0, import_jsx_runtime6.jsx)(Copy, {}), copied ? t("page.copied") : t("page.copy")] })] });
}
function Field({ label, children }) {
  return (0, import_jsx_runtime6.jsxs)("div", { className: "grid gap-1 py-2 sm:grid-cols-[10rem_1fr] sm:gap-4", children: [(0, import_jsx_runtime6.jsx)("dt", { className: "text-sm text-muted-foreground", children: label }), (0, import_jsx_runtime6.jsx)("dd", { className: "min-w-0 text-sm", children })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/pages/schedules/config-tab.js
var FINALIZE_COMMAND = "node dist/cli/index.js scheduler sync --finalize";
var REDIS_SNIPPET = `jobs:
  backends:
    redis:
      adapter: redis
      # Connection options: see the README of @nocobase/app-plugin-jobs-redis
      concurrency: 1
      attempts: 1
scheduler:
  jobs: redis`;
function ConfigTab({ jobs }) {
  const { t } = useSchedulerTranslation();
  if (!jobs)
    return (0, import_jsx_runtime7.jsx)("p", { className: "text-sm text-muted-foreground", children: t("page.loadFailed") });
  const source = (value) => (0, import_jsx_runtime7.jsx)(Tag, { tone: "muted", children: t(`config.sources.${value ?? "default"}`) });
  const memory = !jobs.multiInstance;
  const rows = [
    {
      key: "configuration",
      label: t("config.rows.configuration"),
      value: (0, import_jsx_runtime7.jsx)("span", { className: "font-medium", children: jobs.configuration ?? t("config.builtIn") }),
      effect: (0, import_jsx_runtime7.jsx)(Rich, { text: t(jobs.selectedBy === "scheduler.jobs" ? "config.selectedByScheduler" : jobs.selectedBy === "jobs.default" ? "config.selectedByDefault" : "config.selectedByBuiltIn") }),
      source: source(jobs.sources.configuration)
    },
    {
      key: "backend",
      label: t("config.rows.backend"),
      value: (0, import_jsx_runtime7.jsx)("span", { className: "font-medium", children: memory ? t("config.memoryBackend") : jobs.adapter }),
      effect: memory ? (0, import_jsx_runtime7.jsx)(Rich, { text: t("config.memoryEffect", {
        path: `\`${jobs.persistencePath ?? "storage/jobs"}\``
      }) }) : (0, import_jsx_runtime7.jsxs)("span", { className: "space-y-1", children: [(0, import_jsx_runtime7.jsx)(Rich, { text: t("config.sharedEffect", { adapter: jobs.adapter }) }), (0, import_jsx_runtime7.jsx)("span", { className: "block", children: (0, import_jsx_runtime7.jsx)(Tag, { tone: jobs.pluginRegistered ? "success" : "danger", children: t("config.plugin", {
        plugin: `@nocobase/app-plugin-jobs-${jobs.adapter}`
      }) }) })] }),
      source: source(jobs.sources.adapter)
    },
    {
      key: "multiInstance",
      label: t("config.rows.multiInstance"),
      value: (0, import_jsx_runtime7.jsx)(Tag, { tone: memory ? "danger" : "success", children: t(memory ? "config.unsupported" : "config.supported") }),
      effect: t(memory ? "config.multiUnsupported" : "config.multiSupported"),
      source: (0, import_jsx_runtime7.jsx)("span", { className: "text-xs text-muted-foreground", children: t("config.sources.backend") })
    },
    {
      key: "concurrency",
      label: t("config.rows.concurrency"),
      value: (0, import_jsx_runtime7.jsx)("span", { className: "font-medium", children: jobs.concurrency }),
      effect: t("config.concurrencyEffect", { count: jobs.concurrency }),
      source: source(jobs.sources.concurrency)
    },
    {
      key: "attempts",
      label: t("config.rows.attempts"),
      value: (0, import_jsx_runtime7.jsxs)("span", { className: "inline-flex items-center gap-1.5 font-medium", children: [jobs.attempts, (0, import_jsx_runtime7.jsx)(Tag, { tone: jobs.attempts === 1 ? "success" : "warning", children: t(jobs.attempts === 1 ? "config.attemptsOk" : "config.attemptsWarn") })] }),
      effect: t(jobs.attempts === 1 ? "config.attemptsEffect" : "config.attemptsWarnEffect"),
      source: source(jobs.sources.attempts)
    },
    ...memory ? [] : [
      {
        key: "connection",
        label: t("config.rows.connection"),
        value: (0, import_jsx_runtime7.jsx)(Code, { children: jobs.connection ? t("config.connectionValue", {
          connection: jobs.connection,
          namespace: jobs.namespace
        }) : t("config.namespaceOnly", { namespace: jobs.namespace }) }),
        effect: t("config.connectionEffect"),
        source: source(jobs.sources.connection ?? jobs.sources.namespace)
      }
    ]
  ];
  return (0, import_jsx_runtime7.jsxs)("div", { className: "space-y-6", children: [(0, import_jsx_runtime7.jsxs)(Alert, { className: memory ? "border-amber-500/30 bg-amber-500/5 text-amber-900 dark:text-amber-200" : "border-emerald-500/30 bg-emerald-500/5 text-emerald-900 dark:text-emerald-200", children: [memory ? (0, import_jsx_runtime7.jsx)(TriangleAlert, {}) : (0, import_jsx_runtime7.jsx)(CircleCheck, {}), (0, import_jsx_runtime7.jsx)(AlertTitle, { children: memory ? t("config.memory") : t("config.shared", { adapter: jobs.adapter }) }), memory ? (0, import_jsx_runtime7.jsx)(AlertDescription, { className: "text-amber-900/90 dark:text-amber-200/90", children: t("config.memoryHint") }) : null] }), (0, import_jsx_runtime7.jsxs)("div", { className: "overflow-hidden rounded-xl border", children: [(0, import_jsx_runtime7.jsx)("div", { className: "hidden md:block", children: (0, import_jsx_runtime7.jsxs)(Table, { children: [(0, import_jsx_runtime7.jsx)(TableHeader, { children: (0, import_jsx_runtime7.jsxs)(TableRow, { children: [(0, import_jsx_runtime7.jsx)(TableHead, { className: "pl-4", children: t("config.columns.setting") }), (0, import_jsx_runtime7.jsx)(TableHead, { children: t("config.columns.value") }), (0, import_jsx_runtime7.jsx)(TableHead, { children: t("config.columns.effect") }), (0, import_jsx_runtime7.jsx)(TableHead, { className: "pr-4", children: t("config.columns.source") })] }) }), (0, import_jsx_runtime7.jsx)(TableBody, { children: rows.map((row) => (0, import_jsx_runtime7.jsxs)(TableRow, { children: [(0, import_jsx_runtime7.jsx)(TableCell, { className: "pl-4 font-medium", children: row.label }), (0, import_jsx_runtime7.jsx)(TableCell, { children: row.value }), (0, import_jsx_runtime7.jsx)(TableCell, { className: "text-xs whitespace-normal text-muted-foreground", children: row.effect }), (0, import_jsx_runtime7.jsx)(TableCell, { className: "pr-4", children: row.source })] }, row.key)) })] }) }), (0, import_jsx_runtime7.jsx)("ul", { className: "divide-y md:hidden", children: rows.map((row) => (0, import_jsx_runtime7.jsxs)("li", { className: "space-y-1.5 p-4", children: [(0, import_jsx_runtime7.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [(0, import_jsx_runtime7.jsx)("span", { className: "text-sm font-medium", children: row.label }), row.source] }), (0, import_jsx_runtime7.jsx)("div", { className: "text-sm", children: row.value }), (0, import_jsx_runtime7.jsx)("div", { className: "text-xs text-muted-foreground", children: row.effect })] }, row.key)) }), (0, import_jsx_runtime7.jsx)(RedisGuide, {})] }), (0, import_jsx_runtime7.jsx)(RemovedFromCode, { jobs }), (0, import_jsx_runtime7.jsx)(Notes, { items: [t("config.readOnly")] })] });
}
function RedisGuide() {
  const { t } = useSchedulerTranslation();
  return (0, import_jsx_runtime7.jsxs)(Collapsible, { className: "border-t px-4 py-3", children: [(0, import_jsx_runtime7.jsxs)(CollapsibleTrigger, { className: "group flex items-center gap-1 text-sm text-primary", children: [(0, import_jsx_runtime7.jsx)(ChevronRight, { className: "size-4 transition-transform group-data-[panel-open]:rotate-90" }), t("config.redis.title")] }), (0, import_jsx_runtime7.jsxs)(CollapsibleContent, { className: "space-y-3 pt-3 text-sm", children: [(0, import_jsx_runtime7.jsxs)("ol", { className: "list-decimal space-y-1 pl-5", children: [(0, import_jsx_runtime7.jsx)("li", { children: (0, import_jsx_runtime7.jsx)(Rich, { text: t("config.redis.step1") }) }), (0, import_jsx_runtime7.jsx)("li", { children: (0, import_jsx_runtime7.jsx)(Rich, { text: t("config.redis.step2") }) }), (0, import_jsx_runtime7.jsx)("li", { children: (0, import_jsx_runtime7.jsx)(Rich, { text: t("config.redis.step3") }) })] }), (0, import_jsx_runtime7.jsx)("pre", { className: "overflow-x-auto rounded-lg bg-zinc-900 p-3 font-mono text-xs text-zinc-50 dark:bg-zinc-800", children: REDIS_SNIPPET }), (0, import_jsx_runtime7.jsx)("p", { className: "text-xs text-amber-700 dark:text-amber-300", children: t("config.redis.warning") })] })] });
}
function RemovedFromCode({ jobs }) {
  const { t } = useSchedulerTranslation();
  const { locale } = useLocale();
  const removed = jobs.removedFromCode;
  return (0, import_jsx_runtime7.jsxs)("section", { className: "space-y-3", children: [(0, import_jsx_runtime7.jsx)("h2", { className: "text-base font-semibold", children: t("config.removed.title") }), removed.length === 0 ? (0, import_jsx_runtime7.jsxs)("div", { className: "flex items-start gap-2 rounded-xl border p-4 text-sm", children: [(0, import_jsx_runtime7.jsx)(CircleCheck, { className: "mt-0.5 size-4 shrink-0 text-emerald-600" }), (0, import_jsx_runtime7.jsxs)("div", { children: [(0, import_jsx_runtime7.jsx)("div", { className: "font-medium", children: t("config.removed.consistent") }), (0, import_jsx_runtime7.jsx)("div", { className: "text-xs text-muted-foreground", children: t("config.removed.consistentHint") })] })] }) : (0, import_jsx_runtime7.jsxs)("div", { className: "space-y-4 rounded-xl border p-4", children: [(0, import_jsx_runtime7.jsxs)(Alert, { className: "border-amber-500/30 bg-amber-500/5 text-amber-900 dark:text-amber-200", children: [(0, import_jsx_runtime7.jsx)(TriangleAlert, {}), (0, import_jsx_runtime7.jsx)(AlertTitle, { children: t("config.removed.warning", { count: removed.length }) }), (0, import_jsx_runtime7.jsx)(AlertDescription, { className: "text-amber-900/90 dark:text-amber-200/90", children: t("config.removed.warningHint") })] }), (0, import_jsx_runtime7.jsxs)(Table, { children: [(0, import_jsx_runtime7.jsx)(TableHeader, { children: (0, import_jsx_runtime7.jsxs)(TableRow, { children: [(0, import_jsx_runtime7.jsx)(TableHead, { children: t("config.removed.columns.task") }), (0, import_jsx_runtime7.jsx)(TableHead, { children: t("config.removed.columns.last") }), (0, import_jsx_runtime7.jsx)(TableHead, { className: "hidden md:table-cell", children: t("config.removed.columns.after") })] }) }), (0, import_jsx_runtime7.jsx)(TableBody, { children: removed.map((schedule) => (0, import_jsx_runtime7.jsxs)(TableRow, { children: [(0, import_jsx_runtime7.jsxs)(TableCell, { className: "whitespace-normal", children: [(0, import_jsx_runtime7.jsx)("div", { className: "font-medium", children: schedule.title }), (0, import_jsx_runtime7.jsx)(Code, { children: schedule.key })] }), (0, import_jsx_runtime7.jsx)(TableCell, { children: schedule.lastRunAt ? (0, import_jsx_runtime7.jsxs)("span", { className: "inline-flex flex-wrap items-center gap-1.5", children: [formatTime(schedule.lastRunAt, locale), schedule.lastRun ? (0, import_jsx_runtime7.jsx)(StatusTag, { status: schedule.lastRun.status }) : null] }) : t("config.removed.neverRan") }), (0, import_jsx_runtime7.jsx)(TableCell, { className: "hidden text-xs whitespace-normal text-muted-foreground md:table-cell", children: t("config.removed.after") })] }, schedule.id)) })] }), (0, import_jsx_runtime7.jsxs)("div", { className: "space-y-2", children: [(0, import_jsx_runtime7.jsx)("h3", { className: "text-sm font-medium", children: t("config.removed.how") }), (0, import_jsx_runtime7.jsx)("p", { className: "text-xs text-muted-foreground", children: t("config.removed.howHint") }), (0, import_jsx_runtime7.jsx)(CommandBlock, { command: FINALIZE_COMMAND }), (0, import_jsx_runtime7.jsx)(Notes, { items: [t("config.removed.why"), t("config.removed.full")] })] })] })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/pages/schedules/run-sheet.js
var import_jsx_runtime9 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/components/ui/sheet.js
var import_jsx_runtime8 = __toESM(require_jsx_runtime(), 1);
function Sheet({ ...props }) {
  return (0, import_jsx_runtime8.jsx)(index_parts_exports2.Root, { "data-slot": "sheet", ...props });
}
function SheetPortal({ ...props }) {
  return (0, import_jsx_runtime8.jsx)(index_parts_exports2.Portal, { "data-slot": "sheet-portal", ...props });
}
function SheetOverlay({ className, ...props }) {
  return (0, import_jsx_runtime8.jsx)(index_parts_exports2.Backdrop, { "data-slot": "sheet-overlay", className: cn("fixed inset-0 z-50 bg-black/10 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs", className), ...props });
}
function SheetContent({ className, children, side = "right", showCloseButton = true, ...props }) {
  const { t } = useTranslation("@nocobase/app-plugin-scheduler");
  return (0, import_jsx_runtime8.jsxs)(SheetPortal, { children: [(0, import_jsx_runtime8.jsx)(SheetOverlay, {}), (0, import_jsx_runtime8.jsxs)(index_parts_exports2.Popup, { "data-slot": "sheet-content", "data-side": side, className: cn("fixed z-50 flex flex-col gap-4 bg-popover bg-clip-padding text-sm text-popover-foreground shadow-lg transition duration-200 ease-in-out data-ending-style:opacity-0 data-starting-style:opacity-0 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:border-t data-[side=bottom]:data-ending-style:translate-y-[2.5rem] data-[side=bottom]:data-starting-style:translate-y-[2.5rem] data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=left]:data-ending-style:translate-x-[-2.5rem] data-[side=left]:data-starting-style:translate-x-[-2.5rem] data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=right]:data-ending-style:translate-x-[2.5rem] data-[side=right]:data-starting-style:translate-x-[2.5rem] data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:border-b data-[side=top]:data-ending-style:translate-y-[-2.5rem] data-[side=top]:data-starting-style:translate-y-[-2.5rem] data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm", className), ...props, children: [children, showCloseButton && (0, import_jsx_runtime8.jsxs)(index_parts_exports2.Close, { "data-slot": "sheet-close", render: (0, import_jsx_runtime8.jsx)(Button2, { variant: "ghost", className: "absolute top-3 right-3", size: "icon-sm" }), children: [(0, import_jsx_runtime8.jsx)(X, {}), (0, import_jsx_runtime8.jsx)("span", { className: "sr-only", children: t("page.close") })] })] })] });
}
function SheetHeader({ className, ...props }) {
  return (0, import_jsx_runtime8.jsx)("div", { "data-slot": "sheet-header", className: cn("flex flex-col gap-0.5 p-4", className), ...props });
}
function SheetTitle({ className, ...props }) {
  return (0, import_jsx_runtime8.jsx)(index_parts_exports2.Title, { "data-slot": "sheet-title", className: cn("font-heading text-base font-medium text-foreground", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/pages/schedules/occurrence-text.js
function reasonText(t, reason) {
  if (!reason)
    return void 0;
  const text = t(`reason.${reason}`, { defaultValue: "" });
  return text ? `${text} (${reason})` : reason;
}
function summaryText(summary) {
  if (!summary)
    return void 0;
  const entries = Object.entries(summary);
  if (entries.length === 0)
    return void 0;
  return entries.map(([key, value]) => `${key}: ${typeof value === "string" ? value : JSON.stringify(value)}`).join(" · ");
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/pages/schedules/run-sheet.js
var UNFINISHED2 = /* @__PURE__ */ new Set(["pending", "running", "waiting"]);
function RunSheet({ run, onClose }) {
  return (0, import_jsx_runtime9.jsx)(Sheet, { open: run !== void 0, onOpenChange: (open) => {
    if (!open)
      onClose();
  }, children: (0, import_jsx_runtime9.jsx)(SheetContent, { className: "w-full overflow-y-auto data-[side=right]:w-full data-[side=right]:sm:max-w-lg", children: run ? (0, import_jsx_runtime9.jsx)(RunContent, { run }) : null }) });
}
function RunContent({ run }) {
  const { t } = useSchedulerTranslation();
  const { locale } = useLocale();
  const { occurrence } = run;
  const at = (iso) => formatTime(iso, locale, /* @__PURE__ */ new Date(), true);
  const planned = occurrence.scheduledAt ?? occurrence.startedAt;
  const reason = reasonText(t, occurrence.reason);
  const summary = summaryText(occurrence.resultSummary);
  const finished = !UNFINISHED2.has(occurrence.status);
  const steps = [
    {
      key: "started",
      label: t("run.started"),
      time: at(occurrence.startedAt),
      done: true
    },
    ...occurrence.acceptedAt || occurrence.status === "waiting" ? [
      {
        key: "accepted",
        label: t("run.accepted"),
        time: at(occurrence.acceptedAt),
        done: occurrence.acceptedAt !== void 0
      }
    ] : [],
    {
      key: "finished",
      label: t("run.finished"),
      time: finished ? at(occurrence.finishedAt) : t("run.notYet"),
      done: finished
    }
  ];
  return (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [(0, import_jsx_runtime9.jsx)(SheetHeader, { className: "border-b pr-12", children: (0, import_jsx_runtime9.jsx)(SheetTitle, { children: t("run.title", { title: run.title, time: at(planned) }) }) }), (0, import_jsx_runtime9.jsxs)("div", { className: "space-y-5 px-4 pb-6", children: [(0, import_jsx_runtime9.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [(0, import_jsx_runtime9.jsx)(StatusTag, { status: occurrence.status }), reason ? (0, import_jsx_runtime9.jsx)("span", { className: "text-sm text-muted-foreground", children: reason }) : null] }), (0, import_jsx_runtime9.jsxs)("section", { children: [(0, import_jsx_runtime9.jsx)("h3", { className: "mb-2 text-sm font-medium", children: t("run.timeline") }), (0, import_jsx_runtime9.jsx)("ol", { className: "space-y-3", children: steps.map((step) => (0, import_jsx_runtime9.jsxs)("li", { className: "flex gap-3", children: [(0, import_jsx_runtime9.jsx)("span", { className: cn("mt-1.5 size-2.5 shrink-0 rounded-full", step.done ? "bg-emerald-600" : "bg-muted-foreground/30") }), (0, import_jsx_runtime9.jsxs)("div", { children: [(0, import_jsx_runtime9.jsx)("div", { className: "text-sm font-medium", children: step.label }), (0, import_jsx_runtime9.jsx)("div", { className: "text-xs text-muted-foreground", children: step.time ?? t("page.none") })] })] }, step.key)) })] }), (0, import_jsx_runtime9.jsxs)("dl", { className: "divide-y", children: [(0, import_jsx_runtime9.jsx)(Field, { label: t("run.executions"), children: occurrence.executionCount }), (0, import_jsx_runtime9.jsx)(Field, { label: t("run.target"), children: (0, import_jsx_runtime9.jsxs)("span", { className: "inline-flex flex-wrap items-center gap-1.5", children: [run.targetLabel && run.targetLabel !== occurrence.target.type ? (0, import_jsx_runtime9.jsx)("span", { children: run.targetLabel }) : null, (0, import_jsx_runtime9.jsx)(Code, { children: occurrence.target.type })] }) }), occurrence.target.href || occurrence.target.reference ? (0, import_jsx_runtime9.jsx)(Field, { label: t("run.related"), children: occurrence.target.href ? (0, import_jsx_runtime9.jsx)("a", { href: occurrence.target.href, className: "underline underline-offset-4", children: occurrence.target.reference ? `${occurrence.target.reference.type} #${occurrence.target.reference.id}` : occurrence.target.href }) : `${occurrence.target.reference.type} #${occurrence.target.reference.id}` }) : null, occurrence.targetReceipt ? (0, import_jsx_runtime9.jsx)(Field, { label: t("run.receipt"), children: (0, import_jsx_runtime9.jsx)(Code, { children: JSON.stringify(occurrence.targetReceipt) }) }) : null, summary ? (0, import_jsx_runtime9.jsx)(Field, { label: t("run.summary"), children: (0, import_jsx_runtime9.jsx)("span", { className: "break-words", children: summary }) }) : null] }), occurrence.status === "waiting" ? (0, import_jsx_runtime9.jsxs)("div", { className: "flex gap-2 rounded-lg bg-sky-500/10 p-3 text-xs text-sky-900 dark:text-sky-200", children: [(0, import_jsx_runtime9.jsx)(Info, { className: "mt-0.5 size-4 shrink-0" }), (0, import_jsx_runtime9.jsx)("p", { children: t("run.waitingNote") })] }) : null] })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/pages/schedules/runs-tab.js
var import_jsx_runtime17 = __toESM(require_jsx_runtime(), 1);
var import_react6 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/pages/schedules/occurrence-list.js
var import_jsx_runtime10 = __toESM(require_jsx_runtime(), 1);
var UNFINISHED3 = /* @__PURE__ */ new Set(["pending", "running", "waiting"]);
function OccurrenceList({ items, loading: loading2, hasMore, onMore, onOpen, now, emptyText, titleOf }) {
  const { t } = useSchedulerTranslation();
  const { locale } = useLocale();
  const planned = (item) => item.scheduledAt ?? item.startedAt;
  const duration = (item) => {
    const end = item.finishedAt ? Date.parse(item.finishedAt) : UNFINISHED3.has(item.status) ? now : void 0;
    return end === void 0 ? void 0 : formatDuration(end - Date.parse(item.startedAt), locale);
  };
  const footer = hasMore ? (0, import_jsx_runtime10.jsx)("div", { className: "flex justify-center border-t p-3", children: (0, import_jsx_runtime10.jsx)(Button2, { variant: "outline", size: "sm", disabled: loading2, onClick: onMore, children: t("page.loadMore") }) }) : null;
  if (items.length === 0)
    return (0, import_jsx_runtime10.jsx)("p", { className: "rounded-xl border px-4 py-8 text-center text-sm text-muted-foreground", children: loading2 ? "…" : emptyText });
  return (0, import_jsx_runtime10.jsxs)("div", { className: "overflow-hidden rounded-xl border", children: [(0, import_jsx_runtime10.jsx)("div", { className: "hidden md:block", children: (0, import_jsx_runtime10.jsxs)(Table, { children: [(0, import_jsx_runtime10.jsx)(TableHeader, { children: (0, import_jsx_runtime10.jsxs)(TableRow, { children: [(0, import_jsx_runtime10.jsx)(TableHead, { className: "pl-4", children: t("runs.columns.planned") }), titleOf ? (0, import_jsx_runtime10.jsx)(TableHead, { children: t("runs.columns.task") }) : null, (0, import_jsx_runtime10.jsx)(TableHead, { children: t("runs.columns.result") }), (0, import_jsx_runtime10.jsx)(TableHead, { children: t("runs.columns.reason") }), (0, import_jsx_runtime10.jsx)(TableHead, { children: t("runs.columns.executions") }), (0, import_jsx_runtime10.jsx)(TableHead, { children: t("runs.columns.duration") }), (0, import_jsx_runtime10.jsx)(TableHead, { className: "pr-4", children: t("runs.columns.summary") })] }) }), (0, import_jsx_runtime10.jsx)(TableBody, { children: items.map((item) => (0, import_jsx_runtime10.jsxs)(TableRow, { className: "cursor-pointer", onClick: () => onOpen(item), children: [(0, import_jsx_runtime10.jsx)(TableCell, { className: "pl-4", children: (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "underline underline-offset-4", title: formatFullTime(planned(item), locale), children: formatTime(planned(item), locale, new Date(now), true) }) }), titleOf ? (0, import_jsx_runtime10.jsx)(TableCell, { className: "font-medium whitespace-normal", children: titleOf(item) }) : null, (0, import_jsx_runtime10.jsx)(TableCell, { children: (0, import_jsx_runtime10.jsx)(StatusTag, { status: item.status }) }), (0, import_jsx_runtime10.jsx)(TableCell, { className: "max-w-72 truncate text-muted-foreground", children: reasonText(t, item.reason) ?? t("page.none") }), (0, import_jsx_runtime10.jsx)(TableCell, { className: "tabular-nums", children: item.executionCount }), (0, import_jsx_runtime10.jsx)(TableCell, { className: "text-muted-foreground", children: duration(item) ?? t("page.none") }), (0, import_jsx_runtime10.jsx)(TableCell, { className: "max-w-64 truncate pr-4 text-muted-foreground", children: summaryText(item.resultSummary) ?? t("page.none") })] }, item.id)) })] }) }), (0, import_jsx_runtime10.jsx)("ul", { className: "divide-y md:hidden", children: items.map((item) => (0, import_jsx_runtime10.jsx)("li", { children: (0, import_jsx_runtime10.jsxs)("button", { type: "button", className: "w-full space-y-1.5 p-4 text-left", onClick: () => onOpen(item), children: [(0, import_jsx_runtime10.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [(0, import_jsx_runtime10.jsx)("span", { className: "text-sm font-medium", children: formatTime(planned(item), locale, new Date(now), true) }), (0, import_jsx_runtime10.jsx)(StatusTag, { status: item.status })] }), titleOf ? (0, import_jsx_runtime10.jsx)("div", { className: "text-sm", children: titleOf(item) }) : null, item.reason ? (0, import_jsx_runtime10.jsx)("div", { className: "text-xs text-muted-foreground", children: reasonText(t, item.reason) }) : null, (0, import_jsx_runtime10.jsx)("div", { className: "text-xs text-muted-foreground", children: [
    `${t("runs.columns.executions")} ${item.executionCount}`,
    duration(item)
  ].filter(Boolean).join(" · ") })] }) }, item.id)) }), footer] });
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/pages/schedules/tasks-tab.js
var import_jsx_runtime16 = __toESM(require_jsx_runtime(), 1);
var import_react5 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/components/ui/empty.js
var import_jsx_runtime11 = __toESM(require_jsx_runtime(), 1);
function Empty({ className, ...props }) {
  return (0, import_jsx_runtime11.jsx)("div", { "data-slot": "empty", className: cn("flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-xl border-dashed p-6 text-center text-balance", className), ...props });
}
function EmptyHeader({ className, ...props }) {
  return (0, import_jsx_runtime11.jsx)("div", { "data-slot": "empty-header", className: cn("flex max-w-sm flex-col items-center gap-2", className), ...props });
}
var emptyMediaVariantsBase = cva("mb-2 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0", {
  variants: {
    variant: {
      default: "bg-transparent",
      icon: "flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-4"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});
function emptyMediaVariants(props) {
  return emptyMediaVariantsBase(props);
}
function EmptyMedia({ className, variant = "default", ...props }) {
  return (0, import_jsx_runtime11.jsx)("div", { "data-slot": "empty-icon", "data-variant": variant, className: cn(emptyMediaVariants({ variant, className })), ...props });
}
function EmptyTitle({ className, ...props }) {
  return (0, import_jsx_runtime11.jsx)("div", { "data-slot": "empty-title", className: cn("font-heading text-sm font-medium tracking-tight", className), ...props });
}
function EmptyDescription({ className, ...props }) {
  return (0, import_jsx_runtime11.jsx)("div", { "data-slot": "empty-description", className: cn("text-sm/relaxed text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/components/ui/input.js
var import_jsx_runtime12 = __toESM(require_jsx_runtime(), 1);
function Input2({ className, type, ...props }) {
  return (0, import_jsx_runtime12.jsx)(Input, { type, "data-slot": "input", className: cn("h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/lib/cron.js
var import_react3 = __toESM(require_react(), 1);
var loading;
var loaded;
function useCronDescriber(needed) {
  const [describer, setDescriber] = (0, import_react3.useState)(loaded);
  (0, import_react3.useEffect)(() => {
    if (!needed || describer)
      return;
    let active = true;
    loading ?? (loading = import("./i18n-INO5J6W3.js").then((module) => {
      const cronstrue = module.default;
      loaded = {
        toString: (expression, options) => cronstrue.toString(expression, options)
      };
      return loaded;
    }));
    void loading.then((value) => {
      if (active)
        setDescriber(value);
    }, () => {
      loading = void 0;
    });
    return () => {
      active = false;
    };
  }, [needed, describer]);
  return describer;
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/pages/schedules/schedule-switch.js
var import_jsx_runtime15 = __toESM(require_jsx_runtime(), 1);
var import_react4 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/components/ui/alert-dialog.js
var import_jsx_runtime13 = __toESM(require_jsx_runtime(), 1);
function AlertDialog({ ...props }) {
  return (0, import_jsx_runtime13.jsx)(index_parts_exports3.Root, { "data-slot": "alert-dialog", ...props });
}
function AlertDialogPortal({ ...props }) {
  return (0, import_jsx_runtime13.jsx)(index_parts_exports3.Portal, { "data-slot": "alert-dialog-portal", ...props });
}
function AlertDialogOverlay({ className, ...props }) {
  return (0, import_jsx_runtime13.jsx)(index_parts_exports3.Backdrop, { "data-slot": "alert-dialog-overlay", className: cn("fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0", className), ...props });
}
function AlertDialogContent({ className, size = "default", ...props }) {
  return (0, import_jsx_runtime13.jsxs)(AlertDialogPortal, { children: [(0, import_jsx_runtime13.jsx)(AlertDialogOverlay, {}), (0, import_jsx_runtime13.jsx)(index_parts_exports3.Popup, { "data-slot": "alert-dialog-content", "data-size": size, className: cn("group/alert-dialog-content fixed top-1/2 left-1/2 z-50 grid w-full -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none data-[size=default]:max-w-xs data-[size=sm]:max-w-xs data-[size=default]:sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className), ...props })] });
}
function AlertDialogHeader({ className, ...props }) {
  return (0, import_jsx_runtime13.jsx)("div", { "data-slot": "alert-dialog-header", className: cn("grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-4 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-left sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]", className), ...props });
}
function AlertDialogFooter({ className, ...props }) {
  return (0, import_jsx_runtime13.jsx)("div", { "data-slot": "alert-dialog-footer", className: cn("-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end", className), ...props });
}
function AlertDialogTitle({ className, ...props }) {
  return (0, import_jsx_runtime13.jsx)(index_parts_exports3.Title, { "data-slot": "alert-dialog-title", className: cn("font-heading text-base font-medium sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2", className), ...props });
}
function AlertDialogDescription({ className, ...props }) {
  return (0, import_jsx_runtime13.jsx)(index_parts_exports3.Description, { "data-slot": "alert-dialog-description", className: cn("text-sm text-balance text-muted-foreground md:text-pretty *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground", className), ...props });
}
function AlertDialogCancel({ className, variant = "outline", size = "default", ...props }) {
  return (0, import_jsx_runtime13.jsx)(index_parts_exports3.Close, { "data-slot": "alert-dialog-cancel", className: cn(className), render: (0, import_jsx_runtime13.jsx)(Button2, { variant, size }), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/components/ui/switch.js
var import_jsx_runtime14 = __toESM(require_jsx_runtime(), 1);
function Switch({ className, size = "default", ...props }) {
  return (0, import_jsx_runtime14.jsx)(index_parts_exports5.Root, { "data-slot": "switch", "data-size": size, className: cn("peer group/switch relative inline-flex shrink-0 items-center rounded-full border border-transparent transition-all outline-none group-has-[:focus-visible]/field-label:border-transparent group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[size=default]:h-[calc(var(--spacing)*4.6)] data-[size=default]:w-8 data-[size=sm]:h-[calc(var(--spacing)*3.5)] data-[size=sm]:w-6 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:bg-primary data-unchecked:bg-input dark:data-unchecked:bg-input/80 data-disabled:cursor-not-allowed data-disabled:opacity-50", className), ...props, children: (0, import_jsx_runtime14.jsx)(index_parts_exports5.Thumb, { "data-slot": "switch-thumb", className: "pointer-events-none block rounded-full bg-background ring-0 transition-transform group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 group-data-[size=default]/switch:data-checked:translate-x-[calc(100%-2px)] group-data-[size=sm]/switch:data-checked:translate-x-[calc(100%-2px)] dark:data-checked:bg-primary-foreground group-data-[size=default]/switch:data-unchecked:translate-x-0 group-data-[size=sm]/switch:data-unchecked:translate-x-0 dark:data-unchecked:bg-foreground" }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/pages/schedules/schedule-switch.js
function ScheduleSwitch({ schedule, onChanged }) {
  const { t } = useSchedulerTranslation();
  const api = useSchedulerApi();
  const toaster = useToaster();
  const [confirming, setConfirming] = (0, import_react4.useState)(false);
  const [busy, setBusy] = (0, import_react4.useState)(false);
  if (schedule.lifecycleState === "inactive")
    return (0, import_jsx_runtime15.jsx)("span", { className: "text-muted-foreground", children: "—" });
  const change = async (enabled) => {
    setBusy(true);
    try {
      onChanged(await api.setEnabled(schedule.id, enabled));
      setConfirming(false);
    } catch (error) {
      void toaster.show({
        type: "error",
        title: t("tasks.toggleFailed"),
        ...error instanceof Error ? { description: error.message } : {}
      });
    } finally {
      setBusy(false);
    }
  };
  return (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [(0, import_jsx_runtime15.jsx)(Switch, { checked: schedule.enabled, disabled: busy, "aria-label": t(schedule.enabled ? "tasks.disable" : "tasks.enable", {
    title: schedule.title
  }), onCheckedChange: (checked) => {
    if (checked)
      void change(true);
    else
      setConfirming(true);
  } }), (0, import_jsx_runtime15.jsx)(AlertDialog, { open: confirming, onOpenChange: setConfirming, children: (0, import_jsx_runtime15.jsxs)(AlertDialogContent, { children: [(0, import_jsx_runtime15.jsxs)(AlertDialogHeader, { children: [(0, import_jsx_runtime15.jsx)(AlertDialogTitle, { children: t("pause.title", { title: schedule.title }) }), (0, import_jsx_runtime15.jsxs)(AlertDialogDescription, { render: (0, import_jsx_runtime15.jsx)("div", {}), children: [(0, import_jsx_runtime15.jsx)("p", { children: t("pause.description") }), (0, import_jsx_runtime15.jsxs)("ul", { className: "mt-2 list-disc space-y-1 pl-5 text-left", children: [(0, import_jsx_runtime15.jsx)("li", { children: t("pause.running") }), (0, import_jsx_runtime15.jsx)("li", { children: t("pause.missed") }), (0, import_jsx_runtime15.jsx)("li", { children: t("pause.redeploy") }), schedule.limit !== void 0 ? (0, import_jsx_runtime15.jsx)("li", { children: t("pause.limit") }) : null] })] })] }), (0, import_jsx_runtime15.jsxs)(AlertDialogFooter, { children: [(0, import_jsx_runtime15.jsx)(AlertDialogCancel, { disabled: busy, children: t("pause.cancel") }), (0, import_jsx_runtime15.jsx)(Button2, { variant: "destructive", disabled: busy, onClick: () => void change(false), children: t("pause.confirm") })] })] }) })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/pages/schedules/tasks-tab.js
var FILTERS = ["all", "running", "attention", "paused", "removed"];
function TasksTab({ schedules, now, canManage, onOpen, onChanged }) {
  const { t } = useSchedulerTranslation();
  const [filter, setFilter] = (0, import_react5.useState)("all");
  const [search, setSearch] = (0, import_react5.useState)("");
  const attention = (0, import_react5.useMemo)(() => schedules.map((schedule) => attentionOf(schedule, now)).filter((item) => item !== void 0), [schedules, now]);
  const needing = (0, import_react5.useMemo)(() => new Set(attention.map((item) => item.schedule.id)), [attention]);
  const matches = (schedule, which) => {
    const state = scheduleState(schedule);
    switch (which) {
      case "all":
        return true;
      case "attention":
        return needing.has(schedule.id);
      case "running":
        return state === "running";
      case "paused":
        return state === "paused";
      case "removed":
        return state === "removed";
    }
  };
  if (schedules.length === 0)
    return (0, import_jsx_runtime16.jsx)(EmptySchedules, {});
  const query = search.trim().toLowerCase();
  const shown = schedules.filter((schedule) => matches(schedule, filter) && (!query || schedule.title.toLowerCase().includes(query) || schedule.key.toLowerCase().includes(query)));
  const running = schedules.filter((item) => scheduleState(item) === "running");
  const next = running.filter((item) => item.nextRunAt !== void 0).sort((a, b) => Date.parse(a.nextRunAt) - Date.parse(b.nextRunAt))[0];
  return (0, import_jsx_runtime16.jsxs)("div", { className: "space-y-4", children: [attention.length > 0 ? (0, import_jsx_runtime16.jsx)(AttentionAlert, { items: attention }) : null, (0, import_jsx_runtime16.jsxs)("div", { className: "grid grid-cols-2 gap-3 lg:grid-cols-4", children: [(0, import_jsx_runtime16.jsx)(Stat, { value: String(schedules.length), label: t("tasks.stats.total") }), (0, import_jsx_runtime16.jsx)(Stat, { value: String(running.length), label: t("tasks.stats.running") }), (0, import_jsx_runtime16.jsx)(Stat, { value: String(attention.length), label: t("tasks.stats.attention"), danger: attention.length > 0 }), (0, import_jsx_runtime16.jsx)(NextRun, { schedule: next, now })] }), (0, import_jsx_runtime16.jsxs)("div", { className: "flex flex-col gap-3 md:flex-row md:items-center md:justify-between", children: [(0, import_jsx_runtime16.jsx)("div", { className: "flex flex-wrap gap-2", role: "group", children: FILTERS.map((which) => {
    const count = schedules.filter((item) => matches(item, which)).length;
    if (which !== "all" && count === 0)
      return null;
    return (0, import_jsx_runtime16.jsxs)(Chip, { active: filter === which, onClick: () => setFilter(which), children: [t(`tasks.filters.${which}`), " ", count] }, which);
  }) }), (0, import_jsx_runtime16.jsxs)("div", { className: "relative md:w-64", children: [(0, import_jsx_runtime16.jsx)(Search, { className: "pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" }), (0, import_jsx_runtime16.jsx)(Input2, { value: search, onChange: (event) => setSearch(event.target.value), placeholder: t("tasks.filters.search"), "aria-label": t("tasks.filters.search"), className: "pl-8" })] })] }), shown.length === 0 ? (0, import_jsx_runtime16.jsx)("p", { className: "rounded-lg border px-4 py-8 text-center text-sm text-muted-foreground", children: t("tasks.noMatch") }) : (0, import_jsx_runtime16.jsx)(ScheduleList, { schedules: shown, now, canManage, onOpen, onChanged }), canManage ? null : (0, import_jsx_runtime16.jsx)("p", { className: "text-xs text-muted-foreground", children: t("tasks.readOnly") }), (0, import_jsx_runtime16.jsx)(Notes, { items: [
    t("tasks.notes.running"),
    t("tasks.notes.pause"),
    t("tasks.notes.removed"),
    t("tasks.notes.internal")
  ] })] });
}
function Chip({ active, onClick, children }) {
  return (0, import_jsx_runtime16.jsx)("button", { type: "button", "aria-pressed": active, onClick, className: cn("h-7 rounded-full border px-3 text-xs transition-colors", active ? "border-primary bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"), children });
}
function Stat({ value, label, danger = false }) {
  return (0, import_jsx_runtime16.jsxs)("div", { className: "rounded-xl border bg-card px-4 py-3", children: [(0, import_jsx_runtime16.jsx)("div", { className: cn("text-2xl font-semibold tabular-nums", danger && "text-destructive"), children: value }), (0, import_jsx_runtime16.jsx)("div", { className: "mt-1 truncate text-xs text-muted-foreground", children: label })] });
}
function NextRun({ schedule, now }) {
  const { t } = useSchedulerTranslation();
  const { locale } = useLocale();
  return (0, import_jsx_runtime16.jsx)(Stat, { value: formatTime(schedule == null ? void 0 : schedule.nextRunAt, locale, new Date(now)) ?? t("page.none"), label: schedule ? t("tasks.stats.nextOf", { title: schedule.title }) : t("tasks.stats.next") });
}
function AttentionAlert({ items }) {
  const { t } = useSchedulerTranslation();
  const { locale } = useLocale();
  return (0, import_jsx_runtime16.jsxs)(Alert, { className: "border-amber-500/30 bg-amber-500/5 text-amber-900 dark:text-amber-200", children: [(0, import_jsx_runtime16.jsx)(TriangleAlert, {}), (0, import_jsx_runtime16.jsx)(AlertTitle, { children: t("tasks.attention.title", { count: items.length }) }), (0, import_jsx_runtime16.jsx)(AlertDescription, { className: "text-amber-900/90 dark:text-amber-200/90", children: (0, import_jsx_runtime16.jsx)("ul", { className: "space-y-0.5", children: items.map(({ kind, schedule }) => {
    var _a;
    return (0, import_jsx_runtime16.jsx)("li", { children: (0, import_jsx_runtime16.jsx)(Rich, { text: kind === "target" ? t("tasks.attention.target", {
      title: schedule.title,
      target: `\`${schedule.targetType}\``,
      state: t(`targetState.${schedule.targetState}`)
    }) : kind === "waiting" ? t("tasks.attention.waiting", {
      title: schedule.title,
      time: formatTime(schedule.lastRunAt, locale)
    }) : t("tasks.attention.failed", {
      title: schedule.title,
      status: t(`status.${(_a = schedule.lastRun) == null ? void 0 : _a.status}`)
    }) }) }, schedule.id);
  }) }) })] });
}
function EmptySchedules() {
  const { t } = useSchedulerTranslation();
  return (0, import_jsx_runtime16.jsx)(Empty, { className: "border", children: (0, import_jsx_runtime16.jsxs)(EmptyHeader, { children: [(0, import_jsx_runtime16.jsx)(EmptyMedia, { variant: "icon", children: (0, import_jsx_runtime16.jsx)(CalendarClock, {}) }), (0, import_jsx_runtime16.jsx)(EmptyTitle, { children: t("empty.title") }), (0, import_jsx_runtime16.jsx)(EmptyDescription, { children: (0, import_jsx_runtime16.jsx)(Rich, { text: t("empty.description") }) }), (0, import_jsx_runtime16.jsx)(EmptyDescription, { className: "text-xs", children: t("empty.internal") })] }) });
}
function Rule({ schedule }) {
  const { t } = useSchedulerTranslation();
  const { locale } = useLocale();
  const describer = useCronDescriber(!isCommonCron(schedule.cron));
  const sentence = describeCron(schedule.cron, t, locale, describer);
  return (0, import_jsx_runtime16.jsxs)("div", { className: "min-w-0", children: [sentence === schedule.cron ? null : (0, import_jsx_runtime16.jsx)("div", { children: sentence }), (0, import_jsx_runtime16.jsxs)("div", { className: "mt-0.5 text-xs text-muted-foreground", children: [(0, import_jsx_runtime16.jsx)(Code, { children: schedule.cron }), " · ", schedule.timezone] })] });
}
function LastRun({ schedule, now }) {
  const { t } = useSchedulerTranslation();
  const { locale } = useLocale();
  const when = formatTime(schedule.lastRunAt, locale, new Date(now));
  if (!when)
    return (0, import_jsx_runtime16.jsx)("span", { className: "text-muted-foreground", children: t("page.none") });
  return (0, import_jsx_runtime16.jsxs)("span", { className: "inline-flex flex-wrap items-center gap-1.5", title: formatFullTime(schedule.lastRunAt, locale), children: [when, schedule.lastRun ? (0, import_jsx_runtime16.jsx)(StatusTag, { status: schedule.lastRun.status }) : null] });
}
function Totals({ schedule }) {
  const { t } = useSchedulerTranslation();
  return (0, import_jsx_runtime16.jsx)("span", { className: "text-xs text-muted-foreground", children: t("tasks.totals", {
    runs: schedule.runCount,
    succeeded: schedule.completedCount
  }) });
}
function ScheduleList({ schedules, now, canManage, onOpen, onChanged }) {
  const { t } = useSchedulerTranslation();
  const { locale } = useLocale();
  const next = (schedule) => scheduleState(schedule) === "removed" || !schedule.enabled ? void 0 : formatTime(schedule.nextRunAt, locale, new Date(now));
  return (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [(0, import_jsx_runtime16.jsx)("div", { className: "hidden overflow-hidden rounded-xl border md:block", children: (0, import_jsx_runtime16.jsxs)(Table, { children: [(0, import_jsx_runtime16.jsx)(TableHeader, { children: (0, import_jsx_runtime16.jsxs)(TableRow, { children: [(0, import_jsx_runtime16.jsx)(TableHead, { className: "pl-4", children: t("tasks.columns.task") }), (0, import_jsx_runtime16.jsx)(TableHead, { children: t("tasks.columns.rule") }), (0, import_jsx_runtime16.jsx)(TableHead, { children: t("tasks.columns.next") }), (0, import_jsx_runtime16.jsx)(TableHead, { children: t("tasks.columns.last") }), (0, import_jsx_runtime16.jsx)(TableHead, { children: t("tasks.columns.totals") }), (0, import_jsx_runtime16.jsx)(TableHead, { children: t("tasks.columns.state") }), canManage ? (0, import_jsx_runtime16.jsx)(TableHead, { className: "pr-4", children: t("tasks.columns.enabled") }) : null] }) }), (0, import_jsx_runtime16.jsx)(TableBody, { children: schedules.map((schedule) => (0, import_jsx_runtime16.jsxs)(TableRow, { className: "cursor-pointer", onClick: () => onOpen(schedule.id), children: [(0, import_jsx_runtime16.jsx)(TableCell, { className: "pl-4 whitespace-normal", children: (0, import_jsx_runtime16.jsx)(TaskName, { schedule }) }), (0, import_jsx_runtime16.jsx)(TableCell, { className: "whitespace-normal", children: (0, import_jsx_runtime16.jsx)(Rule, { schedule }) }), (0, import_jsx_runtime16.jsx)(TableCell, { children: next(schedule) ?? t("page.none") }), (0, import_jsx_runtime16.jsx)(TableCell, { children: (0, import_jsx_runtime16.jsx)(LastRun, { schedule, now }) }), (0, import_jsx_runtime16.jsx)(TableCell, { children: (0, import_jsx_runtime16.jsx)(Totals, { schedule }) }), (0, import_jsx_runtime16.jsx)(TableCell, { children: (0, import_jsx_runtime16.jsx)(StateTag, { schedule }) }), canManage ? (0, import_jsx_runtime16.jsx)(TableCell, { className: "pr-4", onClick: (event) => event.stopPropagation(), children: (0, import_jsx_runtime16.jsx)(ScheduleSwitch, { schedule, onChanged }) }) : null] }, schedule.id)) })] }) }), (0, import_jsx_runtime16.jsx)("ul", { className: "space-y-3 md:hidden", children: schedules.map((schedule) => (0, import_jsx_runtime16.jsxs)("li", { className: "cursor-pointer rounded-xl border bg-card p-4", onClick: () => onOpen(schedule.id), children: [(0, import_jsx_runtime16.jsxs)("div", { className: "flex items-start justify-between gap-3", children: [(0, import_jsx_runtime16.jsx)(TaskName, { schedule }), canManage ? (0, import_jsx_runtime16.jsx)("div", { onClick: (event) => event.stopPropagation(), children: (0, import_jsx_runtime16.jsx)(ScheduleSwitch, { schedule, onChanged }) }) : null] }), (0, import_jsx_runtime16.jsx)("div", { className: "mt-3 text-sm", children: (0, import_jsx_runtime16.jsx)(Rule, { schedule }) }), (0, import_jsx_runtime16.jsxs)("dl", { className: "mt-3 grid grid-cols-2 gap-2 text-sm", children: [(0, import_jsx_runtime16.jsxs)("div", { children: [(0, import_jsx_runtime16.jsx)("dt", { className: "text-xs text-muted-foreground", children: t("tasks.columns.next") }), (0, import_jsx_runtime16.jsx)("dd", { children: next(schedule) ?? t("page.none") })] }), (0, import_jsx_runtime16.jsxs)("div", { children: [(0, import_jsx_runtime16.jsx)("dt", { className: "text-xs text-muted-foreground", children: t("tasks.columns.last") }), (0, import_jsx_runtime16.jsx)("dd", { children: (0, import_jsx_runtime16.jsx)(LastRun, { schedule, now }) })] })] }), (0, import_jsx_runtime16.jsxs)("div", { className: "mt-3 flex flex-wrap items-center justify-between gap-2", children: [(0, import_jsx_runtime16.jsx)(StateTag, { schedule }), (0, import_jsx_runtime16.jsx)(Totals, { schedule })] })] }, schedule.id)) })] });
}
function TaskName({ schedule }) {
  return (0, import_jsx_runtime16.jsxs)("div", { className: "min-w-0", children: [(0, import_jsx_runtime16.jsx)("div", { className: "font-medium", children: schedule.title }), (0, import_jsx_runtime16.jsx)(Code, { className: "mt-0.5 inline-block", children: schedule.key })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/pages/schedules/runs-tab.js
var RANGES = { day: 1, week: 7, month: 30, quarter: 90 };
var DAY_MS = 24 * 60 * 60 * 1e3;
var SELECT = "h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30";
function RunsTab({ schedules, now, onOpen }) {
  const { t } = useSchedulerTranslation();
  const api = useSchedulerApi();
  const [scheduleId, setScheduleId] = (0, import_react6.useState)("");
  const [group, setGroup] = (0, import_react6.useState)("all");
  const [range, setRange] = (0, import_react6.useState)(() => ({
    name: "month",
    from: new Date(Date.now() - RANGES.month * DAY_MS).toISOString()
  }));
  const titles = (0, import_react6.useMemo)(() => new Map(schedules.map((schedule) => [schedule.id, schedule.title])), [schedules]);
  const filters = {
    ...scheduleId ? { scheduleId } : {},
    statuses: RESULT_GROUPS[group],
    from: range.from
  };
  const runs = usePagedOccurrences((pageToken) => api.listOccurrences(filters, pageToken), JSON.stringify(filters));
  return (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-4", children: [(0, import_jsx_runtime17.jsxs)("div", { className: "flex flex-col gap-3 md:flex-row md:items-center md:justify-between", children: [(0, import_jsx_runtime17.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [(0, import_jsx_runtime17.jsxs)("select", { className: SELECT, value: scheduleId, "aria-label": t("runs.columns.task"), onChange: (event) => setScheduleId(event.target.value), children: [(0, import_jsx_runtime17.jsx)("option", { value: "", children: t("runs.allTasks") }), schedules.map((schedule) => (0, import_jsx_runtime17.jsx)("option", { value: schedule.id, children: schedule.title }, schedule.id))] }), Object.keys(RESULT_GROUPS).map((name) => (0, import_jsx_runtime17.jsx)(Chip, { active: group === name, onClick: () => setGroup(name), children: t(`runs.groups.${name}`) }, name))] }), (0, import_jsx_runtime17.jsx)("select", { className: SELECT, value: range.name, "aria-label": t("runs.columns.planned"), onChange: (event) => {
    const name = event.target.value;
    setRange({
      name,
      from: new Date(Date.now() - RANGES[name] * DAY_MS).toISOString()
    });
  }, children: Object.keys(RANGES).map((name) => (0, import_jsx_runtime17.jsx)("option", { value: name, children: t(`runs.ranges.${name}`) }, name)) })] }), runs.error ? (0, import_jsx_runtime17.jsx)(LoadError, { title: t("page.loadFailed"), error: runs.error, onRetry: runs.reload }) : null, (0, import_jsx_runtime17.jsx)(OccurrenceList, { items: runs.items, loading: runs.loading, hasMore: runs.hasMore, onMore: runs.more, onOpen, now, emptyText: t("runs.noRuns"), titleOf: (occurrence) => titles.get(occurrence.scheduleId) ?? occurrence.scheduleId }), (0, import_jsx_runtime17.jsx)(Notes, { items: [t("runs.notes.order"), t("runs.notes.removed")] })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/pages/schedules/schedule-detail.js
var import_jsx_runtime18 = __toESM(require_jsx_runtime(), 1);
function ScheduleDetail({ id, now, canManage, onBack, onOpenRun, onChanged }) {
  const { t } = useSchedulerTranslation();
  const api = useSchedulerApi();
  const detail = useLoad(() => api.getSchedule(id), id);
  const runs = usePagedOccurrences((pageToken) => api.listScheduleOccurrences(id, pageToken), id);
  const back = (0, import_jsx_runtime18.jsxs)(Button2, { variant: "ghost", size: "sm", className: "-ml-2", onClick: onBack, children: [(0, import_jsx_runtime18.jsx)(ArrowLeft, {}), t("detail.back")] });
  if (detail.error && !detail.data)
    return (0, import_jsx_runtime18.jsxs)("div", { className: "space-y-4", children: [back, (0, import_jsx_runtime18.jsx)(LoadError, { title: t("detail.notFound"), error: detail.error, onRetry: detail.reload })] });
  const schedule = detail.data;
  if (!schedule)
    return (0, import_jsx_runtime18.jsxs)("div", { className: "space-y-4", children: [back, (0, import_jsx_runtime18.jsx)("p", { className: "text-sm text-muted-foreground", children: "…" })] });
  return (0, import_jsx_runtime18.jsxs)("div", { className: "space-y-6", children: [(0, import_jsx_runtime18.jsxs)("div", { className: "space-y-3", children: [back, (0, import_jsx_runtime18.jsxs)("div", { className: "flex flex-wrap items-start justify-between gap-3", children: [(0, import_jsx_runtime18.jsxs)("div", { className: "min-w-0 space-y-1", children: [(0, import_jsx_runtime18.jsx)("h2", { className: "text-xl font-semibold", children: schedule.title }), schedule.description ? (0, import_jsx_runtime18.jsx)("p", { className: "text-sm text-muted-foreground", children: schedule.description }) : null, (0, import_jsx_runtime18.jsx)(StateTag, { schedule })] }), canManage ? (0, import_jsx_runtime18.jsx)(ScheduleSwitch, { schedule, onChanged: (changed) => {
    onChanged(changed);
    detail.reload();
  } }) : null] })] }), (0, import_jsx_runtime18.jsx)(Facts, { schedule }), (0, import_jsx_runtime18.jsxs)("section", { className: "space-y-3", children: [(0, import_jsx_runtime18.jsx)("h3", { className: "text-base font-semibold", children: t("detail.runs") }), (0, import_jsx_runtime18.jsx)(OccurrenceList, { items: runs.items, loading: runs.loading, hasMore: runs.hasMore, onMore: runs.more, onOpen: (occurrence) => onOpenRun(occurrence, schedule), now, emptyText: t("detail.noRuns") }), runs.error ? (0, import_jsx_runtime18.jsx)(LoadError, { title: t("page.loadFailed"), error: runs.error, onRetry: runs.reload }) : null, (0, import_jsx_runtime18.jsx)("p", { className: "text-xs text-muted-foreground", children: t("detail.runsNote") })] })] });
}
function Facts({ schedule }) {
  const { t } = useSchedulerTranslation();
  const { locale } = useLocale();
  const window2 = [
    schedule.from ? t("detail.windowFrom", { time: formatFullTime(schedule.from, locale) }) : void 0,
    schedule.to ? t("detail.windowTo", { time: formatFullTime(schedule.to, locale) }) : void 0,
    schedule.limit !== void 0 ? t("detail.limit", { count: schedule.limit }) : void 0
  ].filter(Boolean);
  return (0, import_jsx_runtime18.jsxs)("dl", { className: "divide-y rounded-xl border px-4", children: [(0, import_jsx_runtime18.jsx)(Field, { label: t("detail.key"), children: (0, import_jsx_runtime18.jsx)(Code, { children: schedule.key }) }), (0, import_jsx_runtime18.jsx)(Field, { label: t("detail.rule"), children: (0, import_jsx_runtime18.jsx)(Rule, { schedule }) }), (0, import_jsx_runtime18.jsx)(Field, { label: t("detail.upcoming"), children: schedule.upcomingRuns.length > 0 ? (0, import_jsx_runtime18.jsx)("ul", { className: "space-y-0.5", children: schedule.upcomingRuns.map((run) => (0, import_jsx_runtime18.jsx)("li", { children: formatFullTime(run, locale) }, run)) }) : (0, import_jsx_runtime18.jsx)("span", { className: "text-muted-foreground", children: t("detail.noUpcoming") }) }), (0, import_jsx_runtime18.jsx)(Field, { label: t("detail.window"), children: window2.length > 0 ? window2.join(" · ") : t("detail.unlimited") }), (0, import_jsx_runtime18.jsxs)(Field, { label: t("detail.target"), children: [(0, import_jsx_runtime18.jsxs)("span", { className: "inline-flex flex-wrap items-center gap-1.5", children: [schedule.targetSummary.href ? (0, import_jsx_runtime18.jsx)("a", { href: schedule.targetSummary.href, className: "underline underline-offset-4", children: schedule.targetSummary.targetLabel }) : (0, import_jsx_runtime18.jsx)("span", { children: schedule.targetSummary.targetLabel }), (0, import_jsx_runtime18.jsx)(Code, { children: schedule.targetType }), (0, import_jsx_runtime18.jsx)(Tag, { tone: schedule.targetState === "ready" ? "success" : "danger", children: t(`targetState.${schedule.targetState}`) })] }), schedule.targetSummary.description ? (0, import_jsx_runtime18.jsx)("p", { className: "mt-1 text-xs text-muted-foreground", children: schedule.targetSummary.description }) : null] }), (0, import_jsx_runtime18.jsx)(Field, { label: t("detail.totals"), children: t("tasks.totals", {
    runs: schedule.runCount,
    succeeded: schedule.completedCount
  }) }), (0, import_jsx_runtime18.jsx)(Field, { label: t("detail.source"), children: (0, import_jsx_runtime18.jsx)(Rich, { text: t("detail.sourceCode") }) })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/pages/schedules/use-now.js
var import_react7 = __toESM(require_react(), 1);
function useNow(interval = 3e4) {
  const [now, setNow] = (0, import_react7.useState)(() => Date.now());
  (0, import_react7.useEffect)(() => {
    const timer = window.setInterval(() => setNow(Date.now()), interval);
    return () => window.clearInterval(timer);
  }, [interval]);
  return now;
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/pages/schedules/use-search-param.js
var import_react8 = __toESM(require_react(), 1);
function useSearchParam(name) {
  const [params, setParams] = useSearchParams();
  const value = params.get(name) ?? void 0;
  const set = (0, import_react8.useCallback)((next, replace = false) => {
    setParams((previous) => {
      const updated = new URLSearchParams(previous);
      if (next === void 0)
        updated.delete(name);
      else
        updated.set(name, next);
      return updated;
    }, { replace });
  }, [name, setParams]);
  return [value, set];
}

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/pages/schedules/index.js
var TABS = ["tasks", "runs", "config"];
function SchedulesPage() {
  var _a;
  const { t } = useSchedulerTranslation();
  const api = useSchedulerApi();
  const now = useNow();
  const [tabParam, setTab] = useSearchParam("tab");
  const tab = TABS.find((item) => item === tabParam) ?? "tasks";
  const [scheduleId, setScheduleId] = useSearchParam("schedule");
  const [run, setRun] = (0, import_react9.useState)();
  const canManage = useCan({
    resource: { type: "settings", id: SCHEDULER_SETTINGS },
    action: "manage"
  }).can;
  const list = useLoad(() => api.listSchedules(), "schedules");
  const schedules = ((_a = list.data) == null ? void 0 : _a.schedules) ?? [];
  const openRun = (occurrence, schedule) => {
    const owner = schedule ?? schedules.find((item) => item.id === occurrence.scheduleId);
    setRun({
      occurrence,
      title: (owner == null ? void 0 : owner.title) ?? occurrence.scheduleId,
      ...owner ? { targetLabel: owner.targetSummary.targetLabel } : {}
    });
  };
  return (0, import_jsx_runtime19.jsxs)("section", { className: "w-full space-y-6 p-4 sm:p-6 md:p-8", children: [(0, import_jsx_runtime19.jsxs)("header", { children: [(0, import_jsx_runtime19.jsx)("h1", { className: "font-heading text-2xl font-semibold tracking-tight", children: t("page.title") }), (0, import_jsx_runtime19.jsx)("p", { className: "mt-1.5 max-w-3xl text-sm text-muted-foreground", children: t("page.description") })] }), list.error && !list.data ? (0, import_jsx_runtime19.jsx)(LoadError, { title: t("page.loadFailed"), error: list.error, onRetry: list.reload }) : scheduleId ? (0, import_jsx_runtime19.jsx)(ScheduleDetail, { id: scheduleId, now, canManage, onBack: () => setScheduleId(void 0), onOpenRun: openRun, onChanged: list.reload }) : (0, import_jsx_runtime19.jsxs)(Tabs, { value: tab, onValueChange: (value) => setTab(value === "tasks" ? void 0 : value, true), children: [(0, import_jsx_runtime19.jsxs)(TabsList, { variant: "line", className: "w-full justify-start border-b", children: [(0, import_jsx_runtime19.jsxs)(TabsTrigger, { value: "tasks", className: "flex-none", children: [t("page.tabs.tasks"), list.data ? (0, import_jsx_runtime19.jsx)("span", { className: "text-xs text-muted-foreground", children: schedules.length }) : null] }), (0, import_jsx_runtime19.jsx)(TabsTrigger, { value: "runs", className: "flex-none", children: t("page.tabs.runs") }), (0, import_jsx_runtime19.jsx)(TabsTrigger, { value: "config", className: "flex-none", children: t("page.tabs.config") })] }), (0, import_jsx_runtime19.jsx)(TabsContent, { value: "tasks", className: "pt-4", children: list.data ? (0, import_jsx_runtime19.jsx)(TasksTab, { schedules, now, canManage, onOpen: (id) => setScheduleId(id), onChanged: list.reload }) : (0, import_jsx_runtime19.jsx)("p", { className: "text-sm text-muted-foreground", children: "…" }) }), (0, import_jsx_runtime19.jsx)(TabsContent, { value: "runs", className: "pt-4", children: tab === "runs" ? (0, import_jsx_runtime19.jsx)(RunsTab, { schedules, now, onOpen: (occurrence) => openRun(occurrence) }) : null }), (0, import_jsx_runtime19.jsx)(TabsContent, { value: "config", className: "pt-4", children: list.data ? (0, import_jsx_runtime19.jsx)(ConfigTab, { jobs: list.data.jobs }) : null })] }), (0, import_jsx_runtime19.jsx)(RunSheet, { run, onClose: () => setRun(void 0) })] });
}
export {
  SchedulesPage as default
};
//# sourceMappingURL=schedules-C5XLS5TH.js.map
