import { DatePicker } from '#components/date-picker';
import { FeedbackForm } from '#components/feedback-form';
import { SessionExpiredAlert } from '#components/session-expired-alert';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '#components/ui/field';
import { Input } from '#components/ui/input';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '#components/ui/input-group';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#components/ui/select';
import { Textarea } from '#components/ui/textarea';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  ApiClientError,
  useApiClient,
  useSubmission,
  useToaster,
} from '@nocobase/app-client';
import { useAuthentication } from '@nocobase/app-plugin-authentication/client';
import { useLocale, useTranslation } from '@nocobase/i18n/client';
import { type ReactElement, useEffect, useMemo, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';

import { formatDayString, parseDay } from '#components/date-range';
import { currencySymbol } from '../expenses/format.js';
import { cartOptionLabel, useCarts } from '../carts/use-carts.js';
import { SALES_PAYMENT_METHODS, type Sale } from './types.js';

export interface SaleFormProps {
  /** When editing, the latest row; omit it when creating. */
  readonly sale?: Sale;
  readonly formId: string;
  readonly onSubmitted: (sale: Sale) => void;
  readonly onSubmittingChange?: (submitting: boolean) => void;
  readonly onNotFound?: () => void;
}

export function SaleForm({
  sale,
  formId,
  onSubmitted,
  onSubmittingChange,
  onNotFound,
}: SaleFormProps): ReactElement {
  const { t } = useTranslation();
  const { locale } = useLocale();
  const api = useApiClient();
  const toaster = useToaster();
  const { session } = useAuthentication();
  const submission = useSubmission({
    scope: `${session?.user.id}:sales:${formId}`,
  });
  const carts = useCarts();
  const entry = useRef(false);

  const schema = useMemo(
    () =>
      z.object({
        soldOn: z
          .string()
          .regex(/^\d{4}-\d{2}-\d{2}$/u, t('sales.validation.soldOnRequired')),
        cartId: z.string().min(1, t('sales.validation.cartRequired')),
        paymentMethod: z.enum(SALES_PAYMENT_METHODS),
        amount: z
          .string()
          .trim()
          .min(1, t('sales.validation.amountRequired'))
          .regex(
            /^\d{1,10}(\.\d{1,2})?$/u,
            t('sales.validation.amountInvalid'),
          ),
        reference: z
          .string()
          .trim()
          .max(64, t('sales.validation.referenceTooLong')),
        notes: z.string().max(2000, t('sales.validation.notesTooLong')),
      }),
    [t],
  );

  // A new row starts on today, read once when the form mounts.
  // oxlint-disable-next-line react/hook-use-state -- a fixed snapshot, never set again.
  const [today] = useState(() => formatDayString(new Date()) ?? '');
  const saved = useMemo(
    () => ({
      soldOn: sale?.soldOn ?? today,
      cartId: sale?.cartId ?? '',
      paymentMethod: sale?.paymentMethod ?? ('cash' as const),
      amount: sale?.amount ?? '',
      reference: sale?.reference ?? '',
      notes: sale?.notes ?? '',
    }),
    [sale, today],
  );
  const form = useForm({
    shouldFocusError: false,
    resolver: zodResolver(schema),
    defaultValues: saved,
  });

  const cartItems = carts.carts.map((cart) => ({
    value: cart.id,
    label: cartOptionLabel(cart),
  }));
  // A new sale starts on the first active cart so the common case needs no click. Editing never overrides the row.
  const firstCartId = carts.carts[0]?.id;
  useEffect(() => {
    if (sale || !firstCartId) return;
    if (form.getValues('cartId')) return;
    form.setValue('cartId', firstCartId, { shouldValidate: false });
  }, [sale, firstCartId, form]);
  const paymentItems = SALES_PAYMENT_METHODS.map((value) => ({
    value,
    label: t(`sales.paymentMethods.${value}`),
  }));

  const validatedSubmit = form.handleSubmit(async (values) => {
    const json = {
      soldOn: values.soldOn,
      cartId: values.cartId,
      paymentMethod: values.paymentMethod,
      amount: values.amount,
      reference: values.reference || null,
      notes: values.notes || null,
    };
    let result: { data: Sale };
    try {
      const response = await submission.run(json, (key) =>
        sale
          ? api.request<{ data: Sale }>({
              path: `sales/${encodeURIComponent(sale.id)}`,
              method: 'PATCH',
              headers: { 'Idempotency-Key': key },
              json,
            })
          : api.request<{ data: Sale }>({
              path: 'sales',
              method: 'POST',
              headers: { 'Idempotency-Key': key },
              json,
            }),
      );
      if (!response) return;
      result = response;
    } catch (error: unknown) {
      const apiError = error instanceof ApiClientError ? error : undefined;
      if (apiError?.status === 401) {
        form.setError('root', { type: 'sessionExpired' });
      } else if (sale && apiError?.status === 404) {
        onNotFound?.();
      } else if (
        apiError?.status === 409 &&
        apiError.reason === 'SALES_DAY_CART_TAKEN'
      ) {
        // That cart already has a row for this day: point at the field rather than the whole form.
        form.setError('cartId', {
          message: t('sales.validation.dayCartTaken'),
        });
      } else {
        form.setError('root', {
          message:
            apiError?.status === 403
              ? t('sales.forbidden')
              : t('sales.requestFailed'),
        });
      }
      return;
    }
    const savedSale = result.data;
    // Drop the page's submitting lock before asking the dialog to close: its `beforeClose` refuses while a save is
    // in flight, so closing from here would otherwise be ignored.
    onSubmittingChange?.(false);
    toaster.show({
      type: 'success',
      title: sale
        ? t('sales.editSuccess', { date: savedSale.soldOn })
        : t('sales.createSuccess', { date: savedSale.soldOn }),
    });
    onSubmitted(savedSale);
  });

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (entry.current) return;
    entry.current = true;
    onSubmittingChange?.(true);
    try {
      await validatedSubmit(event);
    } finally {
      entry.current = false;
      onSubmittingChange?.(false);
    }
  };

  const rootError = form.formState.errors.root;

  return (
    <FeedbackForm
      values={form.getValues}
      savedValues={saved}
      submitting={form.formState.isSubmitting}
      validationErrors={form.formState.errors}
      error={rootError}
      errorContent={
        rootError?.type === 'sessionExpired' ? (
          <SessionExpiredAlert inline />
        ) : (
          rootError?.message
        )
      }
      id={formId}
      noValidate
      onSubmit={(event) => onSubmit(event)}
    >
      <FieldGroup>
        <div className='grid gap-5 sm:grid-cols-2'>
          <Controller
            control={form.control}
            name='amount'
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={`${formId}-amount`}>
                  {t('sales.fields.amount')}
                  <span aria-hidden='true' className='text-destructive'>
                    *
                  </span>
                </FieldLabel>
                <InputGroup>
                  <InputGroupAddon align='inline-start'>
                    <InputGroupText aria-hidden='true'>
                      {currencySymbol(locale)}
                    </InputGroupText>
                  </InputGroupAddon>
                  <InputGroupInput
                    {...field}
                    id={`${formId}-amount`}
                    inputMode='decimal'
                    autoComplete='off'
                    aria-required='true'
                    aria-invalid={fieldState.invalid}
                    placeholder={t('sales.placeholders.amount')}
                  />
                </InputGroup>
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            control={form.control}
            name='soldOn'
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={`${formId}-soldOn`}>
                  {t('sales.fields.soldOn')}
                  <span aria-hidden='true' className='text-destructive'>
                    *
                  </span>
                </FieldLabel>
                <DatePicker
                  id={`${formId}-soldOn`}
                  value={parseDay(field.value)}
                  onChange={(date) => field.onChange(formatDayString(date))}
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
        </div>
        <div className='grid gap-5 sm:grid-cols-2'>
          <Controller
            control={form.control}
            name='cartId'
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={`${formId}-cartId`}>
                  {t('sales.fields.cart')}
                  <span aria-hidden='true' className='text-destructive'>
                    *
                  </span>
                </FieldLabel>
                <Select
                  items={cartItems}
                  value={field.value}
                  disabled={carts.loading || cartItems.length === 0}
                  onValueChange={(value) => {
                    if (value) field.onChange(value);
                  }}
                >
                  <SelectTrigger
                    ref={field.ref}
                    id={`${formId}-cartId`}
                    className='w-full'
                    aria-invalid={fieldState.invalid}
                    onBlur={field.onBlur}
                  >
                    <SelectValue placeholder={t('sales.placeholders.cart')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {cartItems.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <FieldError errors={[fieldState.error]} />
                {!carts.loading && cartItems.length === 0 ? (
                  <p className='text-sm text-muted-foreground'>
                    {t('sales.validation.noCarts')}
                  </p>
                ) : null}
              </Field>
            )}
          />
          <Controller
            control={form.control}
            name='paymentMethod'
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={`${formId}-paymentMethod`}>
                  {t('sales.fields.paymentMethod')}
                </FieldLabel>
                <Select
                  items={paymentItems}
                  value={field.value}
                  onValueChange={(value) => {
                    if (value) field.onChange(value);
                  }}
                >
                  <SelectTrigger
                    ref={field.ref}
                    id={`${formId}-paymentMethod`}
                    className='w-full'
                    aria-invalid={fieldState.invalid}
                    onBlur={field.onBlur}
                  >
                    <SelectValue placeholder={t('sales.placeholders.cart')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {paymentItems.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
        </div>
        <Controller
          control={form.control}
          name='reference'
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={`${formId}-reference`}>
                {t('sales.fields.reference')}
              </FieldLabel>
              <Input
                {...field}
                id={`${formId}-reference`}
                autoComplete='off'
                aria-invalid={fieldState.invalid}
                placeholder={t('sales.placeholders.reference')}
              />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Controller
          control={form.control}
          name='notes'
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={`${formId}-notes`}>
                {t('sales.fields.notes')}
              </FieldLabel>
              <Textarea
                {...field}
                id={`${formId}-notes`}
                rows={3}
                aria-invalid={fieldState.invalid}
                placeholder={t('sales.placeholders.notes')}
              />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
      </FieldGroup>
    </FeedbackForm>
  );
}
