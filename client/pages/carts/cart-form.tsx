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
import { useTranslation } from '@nocobase/i18n/client';
import { type ReactElement, useMemo, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';

import { formatDayString, parseDay } from '#components/date-range';
import { CART_STATUSES, type Cart } from './types.js';

export interface CartFormProps {
  /** When editing, the latest cart; omit it when creating. */
  readonly cart?: Cart;
  readonly formId: string;
  readonly onSubmitted: (cart: Cart) => void;
  readonly onSubmittingChange?: (submitting: boolean) => void;
  readonly onNotFound?: () => void;
}

/**
 * Add or edit a cart: its label, who owns it, who drives it, and whether it still takes sales. Editing is how a cart
 * changes hands, so the same form serves both and the owner/driver fields are always editable.
 */
export function CartForm({
  cart,
  formId,
  onSubmitted,
  onSubmittingChange,
  onNotFound,
}: CartFormProps): ReactElement {
  const { t } = useTranslation();
  const api = useApiClient();
  const toaster = useToaster();
  const { session } = useAuthentication();
  const submission = useSubmission({
    scope: `${session?.user.id}:carts:${formId}`,
  });
  const entry = useRef(false);

  const schema = useMemo(
    () =>
      z.object({
        code: z
          .string()
          .trim()
          .min(1, t('carts.validation.codeRequired'))
          .max(16, t('carts.validation.codeTooLong')),
        name: z
          .string()
          .trim()
          .min(1, t('carts.validation.nameRequired'))
          .max(80, t('carts.validation.nameTooLong')),
        owner: z.string().trim().max(120, t('carts.validation.ownerTooLong')),
        driver: z.string().trim().max(120, t('carts.validation.driverTooLong')),
        status: z.enum(CART_STATUSES),
        startedOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/u),
        notes: z.string().max(2000, t('carts.validation.notesTooLong')),
      }),
    [t],
  );

  // oxlint-disable-next-line react/hook-use-state -- a fixed snapshot, never set again.
  const [today] = useState(() => formatDayString(new Date()) ?? '');
  const saved = useMemo(
    () => ({
      code: cart?.code ?? '',
      name: cart?.name ?? '',
      owner: cart?.owner ?? '',
      driver: cart?.driver ?? '',
      status: cart?.status ?? ('active' as const),
      startedOn: cart?.startedOn ?? today,
      notes: cart?.notes ?? '',
    }),
    [cart, today],
  );
  const form = useForm({
    shouldFocusError: false,
    resolver: zodResolver(schema),
    defaultValues: saved,
  });

  const statusItems = CART_STATUSES.map((value) => ({
    value,
    label: t(`carts.statuses.${value}`),
  }));

  const validatedSubmit = form.handleSubmit(async (values) => {
    const json = {
      code: values.code,
      name: values.name,
      owner: values.owner || null,
      driver: values.driver || null,
      status: values.status,
      startedOn: values.startedOn || null,
      notes: values.notes || null,
    };
    let result: { data: Cart };
    try {
      const response = await submission.run(json, (key) =>
        cart
          ? api.request<{ data: Cart }>({
              path: `carts/${encodeURIComponent(cart.id)}`,
              method: 'PATCH',
              headers: { 'Idempotency-Key': key },
              json,
            })
          : api.request<{ data: Cart }>({
              path: 'carts',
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
      } else if (cart && apiError?.status === 404) {
        onNotFound?.();
      } else if (apiError?.status === 409) {
        form.setError('code', { message: t('carts.validation.codeTaken') });
      } else {
        form.setError('root', {
          message:
            apiError?.status === 403
              ? t('carts.forbidden')
              : t('carts.requestFailed'),
        });
      }
      return;
    }
    const savedCart = result.data;
    onSubmittingChange?.(false);
    toaster.show({
      type: 'success',
      title: cart
        ? t('carts.editSuccess', { code: savedCart.code })
        : t('carts.createSuccess', { code: savedCart.code }),
    });
    onSubmitted(savedCart);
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
            name='code'
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={`${formId}-code`}>
                  {t('carts.fields.code')}
                  <span aria-hidden='true' className='text-destructive'>
                    *
                  </span>
                </FieldLabel>
                <Input
                  {...field}
                  id={`${formId}-code`}
                  autoComplete='off'
                  aria-required='true'
                  aria-invalid={fieldState.invalid}
                  placeholder={t('carts.placeholders.code')}
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            control={form.control}
            name='name'
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={`${formId}-name`}>
                  {t('carts.fields.name')}
                  <span aria-hidden='true' className='text-destructive'>
                    *
                  </span>
                </FieldLabel>
                <Input
                  {...field}
                  id={`${formId}-name`}
                  autoComplete='off'
                  aria-required='true'
                  aria-invalid={fieldState.invalid}
                  placeholder={t('carts.placeholders.name')}
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
        </div>
        <div className='grid gap-5 sm:grid-cols-2'>
          <Controller
            control={form.control}
            name='owner'
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={`${formId}-owner`}>
                  {t('carts.fields.owner')}
                </FieldLabel>
                <Input
                  {...field}
                  id={`${formId}-owner`}
                  autoComplete='off'
                  aria-invalid={fieldState.invalid}
                  placeholder={t('carts.placeholders.owner')}
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            control={form.control}
            name='driver'
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={`${formId}-driver`}>
                  {t('carts.fields.driver')}
                </FieldLabel>
                <Input
                  {...field}
                  id={`${formId}-driver`}
                  autoComplete='off'
                  aria-invalid={fieldState.invalid}
                  placeholder={t('carts.placeholders.driver')}
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
        </div>
        <div className='grid gap-5 sm:grid-cols-2'>
          <Controller
            control={form.control}
            name='status'
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={`${formId}-status`}>
                  {t('carts.fields.status')}
                </FieldLabel>
                <Select
                  items={statusItems}
                  value={field.value}
                  onValueChange={(value) => {
                    if (value) field.onChange(value);
                  }}
                >
                  <SelectTrigger
                    ref={field.ref}
                    id={`${formId}-status`}
                    className='w-full'
                    aria-invalid={fieldState.invalid}
                    onBlur={field.onBlur}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {statusItems.map((item) => (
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
          <Controller
            control={form.control}
            name='startedOn'
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={`${formId}-startedOn`}>
                  {t('carts.fields.startedOn')}
                </FieldLabel>
                <DatePicker
                  id={`${formId}-startedOn`}
                  value={parseDay(field.value)}
                  onChange={(date) => field.onChange(formatDayString(date))}
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
        </div>
        <Controller
          control={form.control}
          name='notes'
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={`${formId}-notes`}>
                {t('carts.fields.notes')}
              </FieldLabel>
              <Textarea
                {...field}
                id={`${formId}-notes`}
                rows={3}
                aria-invalid={fieldState.invalid}
                placeholder={t('carts.placeholders.notes')}
              />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
      </FieldGroup>
    </FeedbackForm>
  );
}
