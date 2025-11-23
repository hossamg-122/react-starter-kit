import type { FieldValues } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@/components/ui/form/field';
import { Textarea } from '@/components/ui/form/textarea';

import type { FormFieldProps, TextareaFieldConfig } from '../types';

export function TextareaField<TFieldValues extends FieldValues = FieldValues>({
  field,
  form,
}: FormFieldProps<TFieldValues>) {
  const textareaField = field as TextareaFieldConfig<TFieldValues>;

  return (
    <Controller
      control={form.control}
      name={field.name}
      render={({ field: formField, fieldState }) => (
        <Field className={field.className}>
          <FieldLabel required={field.required}>{field.label}</FieldLabel>
          <Textarea
            placeholder={field.placeholder}
            disabled={field.disabled}
            rows={textareaField.rows || 4}
            maxLength={textareaField.maxLength}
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
