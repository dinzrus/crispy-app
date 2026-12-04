// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/shared/participant.js
function normalizeDomain(value) {
  const domain = value.toLowerCase();
  if (domain.length > 253 || !domain.includes("."))
    return void 0;
  const labels = domain.split(".");
  if (labels.some((label) => label.length === 0 || label.length > 63 || !/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(label)))
    return void 0;
  return domain;
}
function normalizeMailParticipantAddress(value) {
  if (typeof value !== "string")
    return void 0;
  if (/[^\u0021-\u007e]/.test(value.trim()))
    return void 0;
  const address = value.trim().toLowerCase();
  if (address.length > 320)
    return void 0;
  const at = address.indexOf("@");
  if (at <= 0 || at !== address.lastIndexOf("@"))
    return void 0;
  const local = address.slice(0, at);
  if (local.length > 64 || !/^[a-z0-9!#$%&'*+\-/=?^_`{|}~]+(?:\.[a-z0-9!#$%&'*+\-/=?^_`{|}~]+)*$/.test(local))
    return void 0;
  const domain = normalizeDomain(address.slice(at + 1));
  return domain ? { address, domain } : void 0;
}
function parseMailParticipant(value) {
  if (value.length > 320)
    return void 0;
  if (/[^\u0021-\u007e]/.test(value.trim()))
    return void 0;
  const normalized = value.trim().toLowerCase();
  if (normalized.startsWith("@")) {
    const domain = normalizeDomain(normalized.slice(1));
    return domain ? { field: "domain", value: domain } : void 0;
  }
  const mailbox = normalizeMailParticipantAddress(normalized);
  return mailbox ? { field: "address", value: mailbox.address } : void 0;
}

export {
  parseMailParticipant
};
//# sourceMappingURL=chunk-E33FSAZD.js.map
