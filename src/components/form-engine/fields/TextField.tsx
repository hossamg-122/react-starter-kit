import type { FieldValues } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@/components/ui/form/field';
import { Input } from '@/components/ui/form/input';

import type { FormFieldProps, TextFieldConfig } from '../types';

export function TextField<TFieldValues extends FieldValues = FieldValues>({
  field,
  form,
}: FormFieldProps<TFieldValues>) {
  const textField = field as TextFieldConfig<TFieldValues>;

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
            maxLength={textField.maxLength}
            autoComplete={textField.autoComplete}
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
