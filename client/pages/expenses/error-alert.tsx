import { AlertCircleIcon } from 'lucide-react';
import type { ReactElement } from 'react';

import { SessionExpiredAlert } from '#components/session-expired-alert';
import { Alert, AlertAction, AlertDescription } from '#components/ui/alert';
import { Button } from '#components/ui/button';
import { useTranslation } from '@nocobase/i18n/client';

export interface ErrorAlertProps {
  readonly status: number | undefined;
  readonly onRetry?: () => void;
}

/** The request-failure state of a page or dialog: retry only where a retry can succeed. */
export function ErrorAlert({ status, onRetry }: ErrorAlertProps): ReactElement {
  const { t } = useTranslation();
  if (status === 401) return <SessionExpiredAlert />;
  return (
    <Alert variant='destructive'>
      <AlertCircleIcon />
      <AlertDescription>
        {status === 403 ? t('expenses.forbidden') : t('expenses.requestFailed')}
      </AlertDescription>
      {onRetry && status !== 403 ? (
        <AlertAction>
          <Button variant='outline' size='sm' onClick={onRetry}>
            {t('expenses.retry')}
          </Button>
        </AlertAction>
      ) : null}
    </Alert>
  );
}
