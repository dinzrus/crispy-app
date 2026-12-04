import { ApiClientError, useApiClient } from '@nocobase/app-client';
import { useTranslation } from '@nocobase/i18n/client';
import { type ReactElement, useEffect, useRef, useState } from 'react';
import { useOutletContext, useParams } from 'react-router';

import { RouteDialog } from '#components/route-dialog';
import { useRouteOverlay } from '#components/use-route-overlay';
import { Button } from '#components/ui/button';
import { Skeleton } from '#components/ui/skeleton';
import { Spinner } from '#components/ui/spinner';

import { ErrorAlert } from './error-alert.js';
import { ExpenseForm } from './expense-form.js';
import type { ExpensesOutletContext } from './index.js';
import type { Expense } from './types.js';

const EDIT_FORM_ID = 'expense-edit-form';

/**
 * `/expenses/edit/:expenseId`: the edit dialog over the list, opened from a row's menu. It reads the latest record
 * itself, so the form never starts from a row the list read a while ago.
 */
export default function EditExpensePage(): ReactElement {
  const { expenseId = '' } = useParams();
  return <EditExpense key={expenseId} expenseId={expenseId} />;
}

function EditExpense({
  expenseId,
}: {
  readonly expenseId: string;
}): ReactElement {
  const { t } = useTranslation();
  const api = useApiClient();
  const { reload } = useOutletContext<ExpensesOutletContext>();
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);
  const handleSubmittingChange = (value: boolean): void => {
    submittingRef.current = value;
    setSubmitting(value);
  };

  const [reloadCount, setReloadCount] = useState(0);
  const requestKey = `${expenseId}:${reloadCount}`;
  const [result, setResult] = useState<{
    readonly key: string;
    readonly expense?: Expense;
    readonly error?: unknown;
  }>();

  useEffect(() => {
    const controller = new AbortController();
    const key = `${expenseId}:${reloadCount}`;
    api
      .request<{ data: Expense }>({
        path: `expenses/${encodeURIComponent(expenseId)}`,
        signal: controller.signal,
      })
      .then(
        ({ data }) => {
          if (!controller.signal.aborted) setResult({ key, expense: data });
        },
        (error: unknown) => {
          if (controller.signal.aborted) return;
          setResult({ key, error });
          if (error instanceof ApiClientError && error.status === 404) reload();
        },
      );
    return () => controller.abort();
  }, [api, expenseId, reloadCount, reload]);

  const loading = result?.key !== requestKey;
  const error = loading ? undefined : result?.error;
  const status = error instanceof ApiClientError ? error.status : undefined;
  const expense = loading ? undefined : result?.expense;

  return (
    <RouteDialog
      title={t('expenses.editTitle')}
      description={t('expenses.formDescription')}
      className='sm:max-w-lg'
      beforeClose={() => !submittingRef.current}
      footer={
        expense ? (
          <EditFooter submitting={submitting} />
        ) : (
          <CancelButton label={t('expenses.cancel')} />
        )
      }
    >
      {error ? (
        <ErrorAlert
          status={status}
          onRetry={() => setReloadCount((count) => count + 1)}
        />
      ) : !expense ? (
        <div
          role='status'
          aria-label={t('expenses.editTitle')}
          className='flex flex-col gap-5'
        >
          {['title', 'amount', 'spentOn', 'category'].map((field) => (
            <div key={field} className='flex flex-col gap-2'>
              <Skeleton className='h-4 w-16' />
              <Skeleton className='h-8 w-full' />
            </div>
          ))}
        </div>
      ) : (
        <EditBody
          expense={expense}
          onSubmittingChange={handleSubmittingChange}
        />
      )}
    </RouteDialog>
  );
}

function EditBody({
  expense,
  onSubmittingChange,
}: {
  readonly expense: Expense;
  readonly onSubmittingChange: (submitting: boolean) => void;
}): ReactElement {
  const { close } = useRouteOverlay();
  const { reload } = useOutletContext<ExpensesOutletContext>();
  return (
    <ExpenseForm
      formId={EDIT_FORM_ID}
      expense={expense}
      onSubmittingChange={onSubmittingChange}
      onSubmitted={() => {
        reload();
        void close();
      }}
      onNotFound={() => {
        reload();
        void close();
      }}
    />
  );
}

function EditFooter({
  submitting,
}: {
  readonly submitting: boolean;
}): ReactElement {
  const { t } = useTranslation();
  return (
    <>
      <CancelButton label={t('expenses.cancel')} disabled={submitting} />
      <Button type='submit' form={EDIT_FORM_ID} disabled={submitting}>
        {submitting ? <Spinner data-icon='inline-start' /> : null}
        {submitting ? t('expenses.saving') : t('expenses.save')}
      </Button>
    </>
  );
}

function CancelButton({
  label,
  disabled = false,
}: {
  readonly label: string;
  readonly disabled?: boolean;
}): ReactElement {
  const { close } = useRouteOverlay();
  return (
    <Button
      type='button'
      variant='outline'
      disabled={disabled}
      onClick={() => void close()}
    >
      {label}
    </Button>
  );
}
