/** One CSV field: quoted only when it must be, with embedded quotes doubled. */
export function csvField(value: string | null): string {
  if (value === null || value === '') return '';
  return /[",\n\r]/u.test(value) ? `"${value.replaceAll('"', '""')}"` : value;
}

/** A header and rows as a CSV document, every field escaped, ending the last row like the others. */
export function csvDocument(
  header: readonly string[],
  rows: readonly (readonly (string | null)[])[],
): string {
  return (
    [header, ...rows]
      .map((row) => row.map((value) => csvField(value)).join(','))
      .join('\r\n') + '\r\n'
  );
}
