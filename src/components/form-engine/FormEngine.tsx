import { zodResolver } from '@hookform/resolvers/zod';
import type { DefaultValues, FieldValues, Resolver } from 'react-hook-form';
import { FormProvider, useForm } from 'react-hook-form';

import { Button, Spinner } from '@/components';

import { FormField } from './FormField';
import type { FormEngineProps } from './types';

export function FormEngine<TFieldValues extends FieldValues = FieldValues>({
  fields,
  schema,
  onSubmit,
  defaultValues,
  mode = 'create',
  submitButtonText,
  isSubmitting = false,
  className,
  children,
}: FormEngineProps<TFieldValues>) {
  const form = useForm<TFieldValues>({
    resolver: zodResolver(schema as never) as Resolver<TFieldValues>,
    defaultValues: defaultValues as DefaultValues<TFieldValues>,
    mode: 'onBlur',
  });

  const handleSubmit = form.handleSubmit(onSubmit);

  const buttonText =
    submitButtonText || (mode === 'create' ? 'Create' : 'Update');

  return (
    <FormProvider {...form}>
      <form onSubmit={handleSubmit} className={className}>
        <div className="space-y-4">
          {fields.map((field) => (
            <FormField key={String(field.name)} field={field} form={form} />
          ))}
        </div>

        {children}

        <Button type="submit" disabled={isSubmitting} className="mt-6 w-full">
          {isSubmitting ? <Spinner className="size-6" /> : buttonText}
        </Button>
      </form>
    </FormProvider>
  );
}
