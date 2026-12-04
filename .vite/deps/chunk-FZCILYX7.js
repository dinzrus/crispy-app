import {
  agentsQueryClient
} from "./chunk-T5AM4V2L.js";
import {
  agentsKeys
} from "./chunk-3H2N5UFO.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/hooks/use-quota-expiry.js
var import_react = __toESM(require_react(), 1);
var subscriptions = /* @__PURE__ */ new Set();
var timer;
function schedule() {
  if (timer)
    clearTimeout(timer);
  timer = void 0;
  const now = Date.now();
  const due = [...subscriptions].filter((s) => s.times.some((time) => time > s.now && time <= now));
  for (const subscriber of due)
    subscriber.now = now;
  const next = Math.min(...[...subscriptions].flatMap((s) => s.times.filter((at) => at > now)));
  if (Number.isFinite(next))
    timer = setTimeout(schedule, Math.min(2147483647, Math.max(0, next - now + 25)));
  if (due.length) {
    const cache = agentsQueryClient();
    void cache.invalidateQueries({
      predicate: ({ queryKey }) => {
        const prefixes = [
          agentsKeys.agents,
          agentsKeys.agent("").slice(0, -1),
          agentsKeys.available,
          agentsKeys.chatAgents,
          agentsKeys.runner("").slice(0, -1)
        ];
        return queryKey.length === agentsKeys.runners.length && agentsKeys.runners.every((key, i) => queryKey[i] === key) || prefixes.some((prefix) => prefix.every((key, i) => queryKey[i] === key));
      }
    });
    for (const subscriber of due)
      if (subscriptions.has(subscriber))
        subscriber.update(now);
  }
}
function createClock(signature) {
  let now = Date.now();
  let observed = signature;
  return {
    snapshot: () => now,
    observe: (signature2) => {
      if (observed !== signature2) {
        observed = signature2;
        const at = Date.now();
        if (signature2.split(",").some((time) => Number(time) > now && Number(time) <= at))
          now = at;
      }
      return now;
    },
    advance: (at) => {
      now = at;
    }
  };
}
function useQuotaClock(resets) {
  const signature = [
    ...new Set(resets.flatMap((value) => value && Number.isFinite(Date.parse(value)) ? [Date.parse(value)] : []))
  ].sort((a, b) => a - b).join(",");
  const [clock] = (0, import_react.useState)(() => createClock(signature));
  const subscribe = (0, import_react.useCallback)((changed) => {
    const subscription = {
      times: signature ? signature.split(",").map(Number) : [],
      now: clock.observe(signature),
      update: (now) => {
        clock.advance(now);
        changed();
      }
    };
    subscriptions.add(subscription);
    schedule();
    return () => {
      subscriptions.delete(subscription);
      schedule();
    };
  }, [clock, signature]);
  const snapshot = clock.snapshot;
  return (0, import_react.useSyncExternalStore)(subscribe, snapshot, snapshot);
}
function useQuotaExpiry(items) {
  useQuotaClock(items.flatMap((item) => (item.quota ?? []).map((q) => q.resetsAt)));
}

export {
  useQuotaClock,
  useQuotaExpiry
};
//# sourceMappingURL=chunk-FZCILYX7.js.map
