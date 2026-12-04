import { useAuthentication } from '@nocobase/app-plugin-authentication/client';
import { useTranslation } from '@nocobase/i18n/client';
import { AlertCircleIcon } from 'lucide-react';
import type { ReactElement } from 'react';

import { Alert, AlertAction, AlertDescription } from '#components/ui/alert';
import { Button } from '#components/ui/button';

/**
 * Shown where a request failed with 401: the session ended, so a retry cannot succeed. `refresh()` re-reads the
 * session; the user starts it, never an effect, so the reason is visible before the page leaves.
 */
export function SessionExpiredAlert({
  inline = false,
}: {
  readonly inline?: boolean;
}): ReactElement {
  const { t } = useTranslation();
  const { refresh } = useAuthentication();
  const signIn = (
    <Button
      type='button'
      variant='outline'
      size='sm'
      onClick={() => void refresh()}
    >
      {t('actions.signInAgain')}
    </Button>
  );
  if (inline)
    return (
      <>
        <span>{t('status.sessionExpired')}</span>
        {signIn}
      </>
    );
  return (
    <Alert variant='destructive'>
      <AlertCircleIcon />
      <AlertDescription>{t('status.sessionExpired')}</AlertDescription>
      <AlertAction>{signIn}</AlertAction>
    </Alert>
  );
}
