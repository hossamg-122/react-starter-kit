import type { FieldValues } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@/components/ui/form/field';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/form/select';

import type { FormFieldProps, SelectFieldConfig } from '../types';

export function SelectField<TFieldValues extends FieldValues = FieldValues>({
  field,
  form,
}: FormFieldProps<TFieldValues>) {
  const selectField = field as SelectFieldConfig<TFieldValues>;

  return (
    <Controller
      control={form.control}
      name={field.name}
      render={({ field: formField, fieldState }) => (
        <Field className={field.className}>
          <FieldLabel required={field.required}>{field.label}</FieldLabel>
          <Select
            onValueChange={formField.onChange}
            defaultValue={formField.value}
            disabled={field.disabled}
          >
            <SelectTrigger>
              <SelectValue placeholder={field.placeholder} />
            </SelectTrigger>
            <SelectContent>
              {selectField.options.map((option) => (
                <SelectItem
                  key={String(option.value)}
                  value={String(option.value)}
                  disabled={option.disabled}
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {field.description && (
            <FieldDescription>{field.description}</FieldDescription>
          )}
          <FieldError errors={fieldState.error ? [fieldState.error] : []} />
        </Field>
      )}
    />
  );
}
