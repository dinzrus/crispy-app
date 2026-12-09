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
import { CartForm } from './cart-form.js';
import type { CartsOutletContext } from './index.js';
import type { Cart } from './types.js';

const EDIT_FORM_ID = 'cart-edit-form';

/**
 * `/carts/edit/:cartId`: the edit dialog over the list, opened from a row's menu. It reads the latest cart itself, so
 * the form never starts from what the list read a while ago.
 */
export default function EditCartPage(): ReactElement {
  const { cartId = '' } = useParams();
  return <EditCart key={cartId} cartId={cartId} />;
}

function EditCart({ cartId }: { readonly cartId: string }): ReactElement {
  const { t } = useTranslation();
  const api = useApiClient();
  const { reload } = useOutletContext<CartsOutletContext>();
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);
  const handleSubmittingChange = (value: boolean): void => {
    submittingRef.current = value;
    setSubmitting(value);
  };

  const [reloadCount, setReloadCount] = useState(0);
  const requestKey = `${cartId}:${reloadCount}`;
  const [result, setResult] = useState<{
    readonly key: string;
    readonly cart?: Cart;
    readonly error?: unknown;
  }>();

  useEffect(() => {
    const controller = new AbortController();
    const key = `${cartId}:${reloadCount}`;
    api
      .request<{ data: Cart }>({
        path: `carts/${encodeURIComponent(cartId)}`,
        signal: controller.signal,
      })
      .then(
        ({ data }) => {
          if (!controller.signal.aborted) setResult({ key, cart: data });
        },
        (error: unknown) => {
          if (controller.signal.aborted) return;
          setResult({ key, error });
          if (error instanceof ApiClientError && error.status === 404) reload();
        },
      );
    return () => controller.abort();
  }, [api, cartId, reloadCount, reload]);

  const loading = result?.key !== requestKey;
  const error = loading ? undefined : result?.error;
  const status = error instanceof ApiClientError ? error.status : undefined;
  const cart = loading ? undefined : result?.cart;

  return (
    <RouteDialog
      title={t('carts.editTitle')}
      description={t('carts.formDescription')}
      className='sm:max-w-lg'
      beforeClose={() => !submittingRef.current}
      footer={
        cart ? (
          <EditFooter submitting={submitting} />
        ) : (
          <CancelButton label={t('carts.cancel')} />
        )
      }
    >
      {error ? (
        <ErrorAlert
          status={status}
          onRetry={() => setReloadCount((count) => count + 1)}
        />
      ) : !cart ? (
        <div
          role='status'
          aria-label={t('carts.editTitle')}
          className='flex flex-col gap-5'
        >
          {['code', 'name', 'owner', 'driver'].map((field) => (
            <div key={field} className='flex flex-col gap-2'>
              <Skeleton className='h-4 w-16' />
              <Skeleton className='h-8 w-full' />
            </div>
          ))}
        </div>
      ) : (
        <EditBody cart={cart} onSubmittingChange={handleSubmittingChange} />
      )}
    </RouteDialog>
  );
}

function EditBody({
  cart,
  onSubmittingChange,
}: {
  readonly cart: Cart;
  readonly onSubmittingChange: (submitting: boolean) => void;
}): ReactElement {
  const { close } = useRouteOverlay();
  const { reload } = useOutletContext<CartsOutletContext>();
  return (
    <CartForm
      formId={EDIT_FORM_ID}
      cart={cart}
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
      <CancelButton label={t('carts.cancel')} disabled={submitting} />
      <Button type='submit' form={EDIT_FORM_ID} disabled={submitting}>
        {submitting ? <Spinner data-icon='inline-start' /> : null}
        {submitting ? t('carts.saving') : t('carts.save')}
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
