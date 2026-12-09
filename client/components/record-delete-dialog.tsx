import {
  ApiClientError,
  createUuid,
  useApiClient,
  useToaster,
} from '@nocobase/app-client';
import { useTranslation } from '@nocobase/i18n/client';
import { type ReactElement, useState } from 'react';

import { SessionExpiredAlert } from '#components/session-expired-alert';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '#components/ui/alert-dialog';
import { Spinner } from '#components/ui/spinner';

/**
 * The translation keys one record kind needs to confirm a deletion. Both books use this dialog, so the wording lives
 * with the caller's locale group rather than in here.
 */
export interface DeleteDialogCopy {
  /** Prefix for the delete wording, such as `expenses`. */
  readonly copy: 'expenses' | 'sales' | 'carts';
  /** How the record is named in the title, such as a title or a day and channel. */
  readonly label: string;
}

export interface RecordDeleteDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  /** The API collection the record belongs to, such as `expenses` or `sales`. */
  readonly path: string;
  /** The record to delete. Kept after closing so the title does not go blank during the exit animation. */
  readonly record: { readonly id: string } | null;
  readonly copy: DeleteDialogCopy;
  readonly onDeleted: () => void;
  /** Verify the book after an uncertain response without replaying the delete. */
  readonly onUncertain: () => void;
}

/**
 * Confirms one deletion. The list's own `reload` runs after the outcome, so a delete made by someone else (404) also
 * leaves the rows consistent with the server.
 */
export function RecordDeleteDialog({
  open,
  onOpenChange,
  path,
  record,
  copy,
  onDeleted,
  onUncertain,
}: RecordDeleteDialogProps): ReactElement {
  const { t } = useTranslation();
  const api = useApiClient();
  const toaster = useToaster();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<
    'sessionExpired' | 'forbidden' | 'requestFailed'
  >();
  const ns = copy.copy;

  async function confirmDelete(target: { readonly id: string }): Promise<void> {
    setPending(true);
    setError(undefined);
    try {
      await api.request({
        path: `${path}/${encodeURIComponent(target.id)}`,
        method: 'DELETE',
        headers: { 'Idempotency-Key': `${Date.now()}.${createUuid()}` },
      });
      toaster.show({
        type: 'success',
        title: t(`${ns}.deleted`, { title: copy.label }),
      });
    } catch (caught: unknown) {
      const status = caught instanceof ApiClientError ? caught.status : 0;
      if (status === 0 || status >= 500) {
        setPending(false);
        onUncertain();
        return;
      }
      if (status !== 404) {
        setError(
          status === 401
            ? 'sessionExpired'
            : status === 403
              ? 'forbidden'
              : 'requestFailed',
        );
        setPending(false);
        return;
      }
      // 404: someone else already deleted it. What the user wanted has happened.
      toaster.show({
        type: 'info',
        title: t(`${ns}.alreadyDeleted`, { title: copy.label }),
      });
    }
    setPending(false);
    onDeleted();
  }

  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => {
        if (!next && pending) return;
        if (!next) setError(undefined);
        onOpenChange(next);
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {t(`${ns}.deleteTitle`, { title: copy.label })}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {t(`${ns}.deleteHint`)}
          </AlertDialogDescription>
        </AlertDialogHeader>
        {error === 'sessionExpired' ? (
          <SessionExpiredAlert />
        ) : error ? (
          <p role='alert' className='text-sm text-destructive'>
            {error === 'forbidden'
              ? t(`${ns}.forbidden`)
              : t(`${ns}.deleteFailed`)}
          </p>
        ) : null}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>
            {t(`${ns}.cancel`)}
          </AlertDialogCancel>
          <AlertDialogAction
            variant='destructive'
            disabled={
              pending || (error !== undefined && error !== 'requestFailed')
            }
            onClick={() => {
              if (record) void confirmDelete(record);
            }}
          >
            {pending ? <Spinner data-icon='inline-start' /> : null}
            {pending ? t(`${ns}.deleting`) : t(`${ns}.deleteConfirm`)}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
