// node_modules/.pnpm/@better-auth+core@1.7.21_@better-auth+utils@0.5.1_@better-fetch+fetch@1.3.3_@openteleme_1d6bc645f0bda75c82fa8d63d1c1f1ff/node_modules/@better-auth/core/dist/utils/error-codes.mjs
function defineErrorCodes(codes) {
  return Object.fromEntries(Object.entries(codes).map(([key, value]) => [key, {
    code: key,
    message: value,
    toString: () => key
  }]));
}

export {
  defineErrorCodes
};
//# sourceMappingURL=chunk-KBOLBU3X.js.map
