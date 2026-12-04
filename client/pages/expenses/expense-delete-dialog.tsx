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

import type { Expense } from './types.js';

export interface ExpenseDeleteDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  /** The expense to delete. Kept after closing so the title does not go blank during the exit animation. */
  readonly expense: Pick<Expense, 'id' | 'title'> | null;
  readonly onDeleted: () => void;
  /** Verify the book after an uncertain response without replaying the delete. */
  readonly onUncertain: () => void;
}

/**
 * Confirms one deletion. The list's own `reload` runs after the outcome, so a delete made by someone else (404) also
 * leaves the rows consistent with the server.
 */
export function ExpenseDeleteDialog({
  open,
  onOpenChange,
  expense,
  onDeleted,
  onUncertain,
}: ExpenseDeleteDialogProps): ReactElement {
  const { t } = useTranslation();
  const api = useApiClient();
  const toaster = useToaster();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<
    'sessionExpired' | 'forbidden' | 'requestFailed'
  >();

  async function confirmDelete(
    target: Pick<Expense, 'id' | 'title'>,
  ): Promise<void> {
    setPending(true);
    setError(undefined);
    try {
      await api.request({
        path: `expenses/${encodeURIComponent(target.id)}`,
        method: 'DELETE',
        headers: { 'Idempotency-Key': `${Date.now()}.${createUuid()}` },
      });
      toaster.show({
        type: 'success',
        title: t('expenses.deleted', { title: target.title }),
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
        title: t('expenses.alreadyDeleted', { title: target.title }),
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
            {t('expenses.deleteTitle', { title: expense?.title ?? '' })}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {t('expenses.deleteHint')}
          </AlertDialogDescription>
        </AlertDialogHeader>
        {error === 'sessionExpired' ? (
          <SessionExpiredAlert />
        ) : error ? (
          <p role='alert' className='text-sm text-destructive'>
            {error === 'forbidden'
              ? t('expenses.forbidden')
              : t('expenses.deleteFailed')}
          </p>
        ) : null}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>
            {t('expenses.cancel')}
          </AlertDialogCancel>
          <AlertDialogAction
            variant='destructive'
            disabled={
              pending || (error !== undefined && error !== 'requestFailed')
            }
            onClick={() => {
              if (expense) void confirmDelete(expense);
            }}
          >
            {pending ? <Spinner data-icon='inline-start' /> : null}
            {pending ? t('expenses.deleting') : t('expenses.deleteConfirm')}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
