import { FeedbackForm } from '#components/feedback-form';
import { DatePicker } from '#components/date-picker';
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
import { type ReactElement, useMemo, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';

import { currencySymbol } from './format.js';
import { EXPENSE_CATEGORIES, type Expense } from './types.js';

export interface ExpenseFormProps {
  /** When editing, the latest record; omit it when creating. */
  readonly expense?: Expense;
  readonly formId: string;
  readonly onSubmitted: (expense: Expense) => void;
  readonly onSubmittingChange?: (submitting: boolean) => void;
  readonly onNotFound?: () => void;
}

/** A `YYYY-MM-DD` string as the local calendar day the picker shows. */
function parseDay(day: string | undefined): Date | undefined {
  if (!day) return undefined;
  const [year, month, date] = day.split('-').map(Number) as [
    number,
    number,
    number,
  ];
  const value = new Date(year, month - 1, date);
  return Number.isNaN(value.getTime()) ? undefined : value;
}

/** The picker's date as `YYYY-MM-DD`: its calendar day, never an instant shifted by a time zone. */
function formatDay(date: Date | undefined): string {
  if (!date) return '';
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');
}

export function ExpenseForm({
  expense,
  formId,
  onSubmitted,
  onSubmittingChange,
  onNotFound,
}: ExpenseFormProps): ReactElement {
  const { t } = useTranslation();
  const { locale } = useLocale();
  const api = useApiClient();
  const toaster = useToaster();
  const { session } = useAuthentication();
  const submission = useSubmission({
    scope: `${session?.user.id}:expenses:${formId}`,
  });
  const entry = useRef(false);

  const schema = useMemo(
    () =>
      z.object({
        title: z
          .string()
          .trim()
          .min(1, t('expenses.validation.titleRequired'))
          .max(120, t('expenses.validation.titleTooLong')),
        category: z.enum(EXPENSE_CATEGORIES),
        amount: z
          .string()
          .trim()
          .min(1, t('expenses.validation.amountRequired'))
          .regex(
            /^\d{1,10}(\.\d{1,2})?$/u,
            t('expenses.validation.amountInvalid'),
          ),
        spentOn: z
          .string()
          .regex(
            /^\d{4}-\d{2}-\d{2}$/u,
            t('expenses.validation.spentOnRequired'),
          ),
        vendor: z
          .string()
          .trim()
          .max(120, t('expenses.validation.vendorTooLong')),
        invoiceNumber: z
          .string()
          .trim()
          .max(64, t('expenses.validation.invoiceNumberTooLong')),
        notes: z.string().max(2000, t('expenses.validation.notesTooLong')),
      }),
    [t],
  );

  // A new expense starts on today, read once when the form mounts.
  // oxlint-disable-next-line react/hook-use-state -- the value is a fixed snapshot, never set again.
  const [today] = useState(() => formatDay(new Date()));
  const saved = useMemo(
    () => ({
      title: expense?.title ?? '',
      category: expense?.category ?? ('ingredients' as const),
      amount: expense?.amount ?? '',
      spentOn: expense?.spentOn ?? today,
      vendor: expense?.vendor ?? '',
      invoiceNumber: expense?.invoiceNumber ?? '',
      notes: expense?.notes ?? '',
    }),
    [expense, today],
  );
  const form = useForm({
    shouldFocusError: false,
    resolver: zodResolver(schema),
    defaultValues: saved,
  });

  // The submit wrapper below is the only reporter: an effect mirroring `formState.isSubmitting` would re-assert
  // `true` after the save cleared it, and the overlay's `beforeClose` would then refuse the close it just asked for.

  const categoryItems = EXPENSE_CATEGORIES.map((value) => ({
    value,
    label: t(`expenses.categories.${value}`),
  }));

  const validatedSubmit = form.handleSubmit(async (values) => {
    const json = {
      title: values.title,
      category: values.category,
      amount: values.amount,
      spentOn: values.spentOn,
      vendor: values.vendor || null,
      invoiceNumber: values.invoiceNumber || null,
      notes: values.notes || null,
    };
    let result: { data: Expense };
    try {
      const response = await submission.run(json, (key) =>
        expense
          ? api.request<{ data: Expense }>({
              path: `expenses/${encodeURIComponent(expense.id)}`,
              method: 'PATCH',
              headers: { 'Idempotency-Key': key },
              json,
            })
          : api.request<{ data: Expense }>({
              path: 'expenses',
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
      } else if (expense && apiError?.status === 404) {
        onNotFound?.();
      } else {
        form.setError('root', {
          message:
            apiError?.status === 403
              ? t('expenses.forbidden')
              : t('expenses.requestFailed'),
        });
      }
      return;
    }
    const savedExpense = result.data;
    // Drop the page's submitting lock before asking the dialog to close: its `beforeClose` refuses while a save is in
    // flight, so closing from here would otherwise be ignored and leave the overlay open over a saved record.
    onSubmittingChange?.(false);
    toaster.show({
      type: 'success',
      title: expense
        ? t('expenses.editSuccess', { title: savedExpense.title })
        : t('expenses.createSuccess', { title: savedExpense.title }),
    });
    onSubmitted(savedExpense);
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
        <Controller
          control={form.control}
          name='title'
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={`${formId}-title`}>
                {t('expenses.fields.title')}
                <span aria-hidden='true' className='text-destructive'>
                  *
                </span>
              </FieldLabel>
              <Input
                {...field}
                id={`${formId}-title`}
                autoComplete='off'
                aria-required='true'
                aria-invalid={fieldState.invalid}
                placeholder={t('expenses.placeholders.title')}
              />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
        <div className='grid gap-5 sm:grid-cols-2'>
          <Controller
            control={form.control}
            name='amount'
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={`${formId}-amount`}>
                  {t('expenses.fields.amount')}
                  <span aria-hidden='true' className='text-destructive'>
                    *
                  </span>
                </FieldLabel>
                {/* The currency prefix is the field's own sign, so what is typed is read as pesos without a hint. */}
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
                    placeholder={t('expenses.placeholders.amount')}
                  />
                </InputGroup>
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            control={form.control}
            name='spentOn'
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={`${formId}-spentOn`}>
                  {t('expenses.fields.spentOn')}
                  <span aria-hidden='true' className='text-destructive'>
                    *
                  </span>
                </FieldLabel>
                <DatePicker
                  id={`${formId}-spentOn`}
                  value={parseDay(field.value)}
                  onChange={(date) => field.onChange(formatDay(date))}
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
        </div>
        <Controller
          control={form.control}
          name='category'
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={`${formId}-category`}>
                {t('expenses.fields.category')}
              </FieldLabel>
              <Select
                items={categoryItems}
                value={field.value}
                onValueChange={(value) => {
                  if (value) field.onChange(value);
                }}
              >
                <SelectTrigger
                  ref={field.ref}
                  id={`${formId}-category`}
                  className='w-full'
                  aria-invalid={fieldState.invalid}
                  onBlur={field.onBlur}
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {categoryItems.map((item) => (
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
          name='invoiceNumber'
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={`${formId}-invoiceNumber`}>
                {t('expenses.fields.invoiceNumber')}
              </FieldLabel>
              <Input
                {...field}
                id={`${formId}-invoiceNumber`}
                autoComplete='off'
                aria-invalid={fieldState.invalid}
                placeholder={t('expenses.placeholders.invoiceNumber')}
              />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Controller
          control={form.control}
          name='vendor'
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={`${formId}-vendor`}>
                {t('expenses.fields.vendor')}
              </FieldLabel>
              <Input
                {...field}
                id={`${formId}-vendor`}
                autoComplete='off'
                aria-invalid={fieldState.invalid}
                placeholder={t('expenses.placeholders.vendor')}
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
                {t('expenses.fields.notes')}
              </FieldLabel>
              <Textarea
                {...field}
                id={`${formId}-notes`}
                rows={3}
                aria-invalid={fieldState.invalid}
                placeholder={t('expenses.placeholders.notes')}
              />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
      </FieldGroup>
    </FeedbackForm>
  );
}
