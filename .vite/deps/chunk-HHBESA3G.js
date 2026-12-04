// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/plural-forms.js
function withPluralForms(resource, locale) {
  const categories = new Intl.PluralRules(locale).resolvedOptions().pluralCategories;
  const visit = (node) => {
    if (typeof node !== "object" || node === null)
      return node;
    const copy = {};
    for (const [key, value] of Object.entries(node))
      copy[key] = visit(value);
    for (const [key, value] of Object.entries(node)) {
      if (!key.endsWith("_other") || typeof value !== "string")
        continue;
      const base = key.slice(0, -"_other".length);
      for (const category of categories)
        if (!(`${base}_${category}` in copy))
          copy[`${base}_${category}`] = value;
    }
    return copy;
  };
  return visit(resource);
}

export {
  withPluralForms
};
//# sourceMappingURL=chunk-HHBESA3G.js.map
