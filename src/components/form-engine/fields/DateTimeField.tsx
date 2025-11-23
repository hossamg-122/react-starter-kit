import type { FieldValues } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@/components/ui/form/field';
import { Input } from '@/components/ui/form/input';

import type { DateFieldConfig, FormFieldProps } from '../types';

export function DateTimeField<TFieldValues extends FieldValues = FieldValues>({
  field,
  form,
}: FormFieldProps<TFieldValues>) {
  const dateField = field as DateFieldConfig<TFieldValues>;

  return (
    <Controller
      control={form.control}
      name={field.name}
      render={({ field: formField, fieldState }) => (
        <Field className={field.className}>
          <FieldLabel required={field.required}>{field.label}</FieldLabel>
          <Input
            type={field.type}
            placeholder={field.placeholder}
            disabled={field.disabled}
            min={dateField.min}
            max={dateField.max}
            {...formField}
          />
          {field.description && (
            <FieldDescription>{field.description}</FieldDescription>
          )}
          <FieldError errors={fieldState.error ? [fieldState.error] : []} />
        </Field>
      )}
    />
  );
}
