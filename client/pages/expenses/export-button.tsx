import { useTranslation } from '@nocobase/i18n/client';
import { resolveAppUrl } from '@nocobase/app-client';
import { DownloadIcon } from 'lucide-react';
import type { ReactElement } from 'react';

import { Button } from '#components/ui/button';

export interface ExportButtonProps {
  /**
   * The list's query, as the page holds it: the same search, category and date bounds the rows were read with, so
   * the file matches what is on screen.
   */
  readonly query: Readonly<Record<string, string | undefined>>;
  readonly disabled?: boolean;
  /** The CSV endpoint. Defaults to the expense book's own export. */
  readonly path?: string;
  /** The button's translated label. Defaults to the expense book's export action. */
  readonly label?: string;
}

/**
 * Downloads the filtered expense book as CSV.
 *
 * A plain link, not a fetch: the browser handles the download, the server's `content-disposition` names the file, and
 * the session cookie travels as it does for any navigation. Fetching would hand the CSV body to the JSON client.
 */
export function ExportButton({
  query,
  disabled = false,
  path = '/api/expenses/export',
  label,
}: ExportButtonProps): ReactElement {
  const { t } = useTranslation();
  const params = new URLSearchParams();
  for (const [name, value] of Object.entries(query)) {
    if (value !== undefined && value !== '') params.set(name, value);
  }
  const href = resolveAppUrl(`${path}${params.size ? `?${params}` : ''}`);
  return (
    <Button
      variant='outline'
      render={
        <a
          href={href}
          download
          aria-disabled={disabled || undefined}
          // A disabled control still renders a link; this keeps it from navigating while the list is unusable.
          onClick={(event) => {
            if (disabled) event.preventDefault();
          }}
        />
      }
      nativeButton={false}
    >
      <DownloadIcon aria-hidden='true' data-icon='inline-start' />
      {label ?? t('expenses.exportAction')}
    </Button>
  );
}
