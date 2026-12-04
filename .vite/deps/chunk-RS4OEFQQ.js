// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/locales/merge.js
function mergeLocale(base, extra) {
  const merged = { ...base };
  for (const [key, value] of Object.entries(extra)) {
    const current = merged[key];
    merged[key] = typeof value === "object" && value !== null && typeof current === "object" && current !== null ? mergeLocale(current, value) : value;
  }
  return merged;
}

export {
  mergeLocale
};
//# sourceMappingURL=chunk-RS4OEFQQ.js.map
