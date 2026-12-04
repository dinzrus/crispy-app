import { useTranslation } from '@nocobase/i18n/client';
import { type ReactElement, useRef, useState } from 'react';
import { useOutletContext } from 'react-router';

import { RouteDialog } from '#components/route-dialog';
import { useRouteOverlay } from '#components/use-route-overlay';
import { Button } from '#components/ui/button';
import { Spinner } from '#components/ui/spinner';

import { ExpenseForm } from './expense-form.js';
import type { ExpensesOutletContext } from './index.js';

const CREATE_FORM_ID = 'expense-create-form';

/** `/expenses/new`: the create dialog over the list. */
export default function NewExpensePage(): ReactElement {
  const { t } = useTranslation();
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);
  const handleSubmittingChange = (value: boolean): void => {
    submittingRef.current = value;
    setSubmitting(value);
  };

  return (
    <RouteDialog
      title={t('expenses.createTitle')}
      description={t('expenses.formDescription')}
      className='sm:max-w-lg'
      beforeClose={() => !submittingRef.current}
      footer={<CreateFooter submitting={submitting} />}
    >
      <CreateBody onSubmittingChange={handleSubmittingChange} />
    </RouteDialog>
  );
}

function CreateBody({
  onSubmittingChange,
}: {
  readonly onSubmittingChange: (submitting: boolean) => void;
}): ReactElement {
  const { close } = useRouteOverlay();
  const { reload } = useOutletContext<ExpensesOutletContext>();
  return (
    <ExpenseForm
      formId={CREATE_FORM_ID}
      onSubmittingChange={onSubmittingChange}
      onSubmitted={() => {
        reload();
        void close();
      }}
    />
  );
}

function CreateFooter({
  submitting,
}: {
  readonly submitting: boolean;
}): ReactElement {
  const { t } = useTranslation();
  const { close } = useRouteOverlay();
  return (
    <>
      <Button
        type='button'
        variant='outline'
        disabled={submitting}
        onClick={() => void close()}
      >
        {t('expenses.cancel')}
      </Button>
      <Button type='submit' form={CREATE_FORM_ID} disabled={submitting}>
        {submitting ? <Spinner data-icon='inline-start' /> : null}
        {submitting ? t('expenses.creating') : t('expenses.create')}
      </Button>
    </>
  );
}
