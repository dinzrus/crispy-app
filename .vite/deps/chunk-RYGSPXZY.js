// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/locales/untranslated.js
function untranslated(source, locale) {
  const categories = new Intl.PluralRules(locale).resolvedOptions().pluralCategories;
  const convert = (node) => {
    const result = {};
    for (const [key, value] of Object.entries(node)) {
      if (typeof value !== "string") {
        result[key] = convert(value);
        continue;
      }
      const plural = /^(.*)_(one|other)$/u.exec(key);
      if (!plural) {
        result[key] = value;
        continue;
      }
      result[key] = value;
      const base = plural[1];
      const one = node[`${base}_one`];
      const other = node[`${base}_other`];
      for (const category of categories)
        result[`${base}_${category}`] = category === "one" && typeof one === "string" ? one : typeof other === "string" ? other : value;
    }
    return result;
  };
  return convert(source);
}

export {
  untranslated
};
//# sourceMappingURL=chunk-RYGSPXZY.js.map
