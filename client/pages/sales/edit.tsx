import { ApiClientError, useApiClient } from '@nocobase/app-client';
import { useTranslation } from '@nocobase/i18n/client';
import { type ReactElement, useEffect, useRef, useState } from 'react';
import { useOutletContext, useParams } from 'react-router';

import { RouteDialog } from '#components/route-dialog';
import { useRouteOverlay } from '#components/use-route-overlay';
import { Button } from '#components/ui/button';
import { Skeleton } from '#components/ui/skeleton';
import { Spinner } from '#components/ui/spinner';

import { ErrorAlert } from '../expenses/error-alert.js';
import type { SalesOutletContext } from './index.js';
import { SaleForm } from './sale-form.js';
import type { Sale } from './types.js';

const EDIT_FORM_ID = 'sale-edit-form';

/**
 * `/sales/edit/:saleId`: the edit dialog over the list, opened from a row's menu. It reads the latest row itself, so
 * the form never starts from what the list read a while ago.
 */
export default function EditSalePage(): ReactElement {
  const { saleId = '' } = useParams();
  return <EditSale key={saleId} saleId={saleId} />;
}

function EditSale({ saleId }: { readonly saleId: string }): ReactElement {
  const { t } = useTranslation();
  const api = useApiClient();
  const { reload } = useOutletContext<SalesOutletContext>();
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);
  const handleSubmittingChange = (value: boolean): void => {
    submittingRef.current = value;
    setSubmitting(value);
  };

  const [reloadCount, setReloadCount] = useState(0);
  const requestKey = `${saleId}:${reloadCount}`;
  const [result, setResult] = useState<{
    readonly key: string;
    readonly sale?: Sale;
    readonly error?: unknown;
  }>();

  useEffect(() => {
    const controller = new AbortController();
    const key = `${saleId}:${reloadCount}`;
    api
      .request<{ data: Sale }>({
        path: `sales/${encodeURIComponent(saleId)}`,
        signal: controller.signal,
      })
      .then(
        ({ data }) => {
          if (!controller.signal.aborted) setResult({ key, sale: data });
        },
        (error: unknown) => {
          if (controller.signal.aborted) return;
          setResult({ key, error });
          if (error instanceof ApiClientError && error.status === 404) reload();
        },
      );
    return () => controller.abort();
  }, [api, saleId, reloadCount, reload]);

  const loading = result?.key !== requestKey;
  const error = loading ? undefined : result?.error;
  const status = error instanceof ApiClientError ? error.status : undefined;
  const sale = loading ? undefined : result?.sale;

  return (
    <RouteDialog
      title={t('sales.editTitle')}
      description={t('sales.formDescription')}
      className='sm:max-w-lg'
      beforeClose={() => !submittingRef.current}
      footer={
        sale ? (
          <EditFooter submitting={submitting} />
        ) : (
          <CancelButton label={t('sales.cancel')} />
        )
      }
    >
      {error ? (
        <ErrorAlert
          status={status}
          onRetry={() => setReloadCount((count) => count + 1)}
        />
      ) : !sale ? (
        <div
          role='status'
          aria-label={t('sales.editTitle')}
          className='flex flex-col gap-5'
        >
          {['amount', 'soldOn', 'channel', 'paymentMethod'].map((field) => (
            <div key={field} className='flex flex-col gap-2'>
              <Skeleton className='h-4 w-16' />
              <Skeleton className='h-8 w-full' />
            </div>
          ))}
        </div>
      ) : (
        <EditBody sale={sale} onSubmittingChange={handleSubmittingChange} />
      )}
    </RouteDialog>
  );
}

function EditBody({
  sale,
  onSubmittingChange,
}: {
  readonly sale: Sale;
  readonly onSubmittingChange: (submitting: boolean) => void;
}): ReactElement {
  const { close } = useRouteOverlay();
  const { reload } = useOutletContext<SalesOutletContext>();
  return (
    <SaleForm
      formId={EDIT_FORM_ID}
      sale={sale}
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
      <CancelButton label={t('sales.cancel')} disabled={submitting} />
      <Button type='submit' form={EDIT_FORM_ID} disabled={submitting}>
        {submitting ? <Spinner data-icon='inline-start' /> : null}
        {submitting ? t('sales.saving') : t('sales.save')}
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
