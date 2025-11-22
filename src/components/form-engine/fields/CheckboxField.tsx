import type { FieldValues } from 'react-hook-form';
import { Controller } from 'react-hook-form';
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
} from '@/components/ui/form/field';
import { Checkbox } from '@/components/ui/form/checkbox';
import { cn } from '@/lib/utils';
import type { FormFieldProps, CheckboxFieldConfig } from '../types';

export function CheckboxField<TFieldValues extends FieldValues = FieldValues>({
  field,
  form,
}: FormFieldProps<TFieldValues>) {
  const checkboxField = field as CheckboxFieldConfig<TFieldValues>;

  return (
    <Controller
      control={form.control}
      name={field.name}
      render={({ field: formField, fieldState }) => (
        <Field className={cn('flex-row items-center', field.className)}>
          <div className="flex items-center gap-3">
            <Checkbox
              id={String(field.name)}
              checked={formField.value}
              onCheckedChange={formField.onChange}
              disabled={checkboxField.disabled}
            />
            <div className="flex flex-col gap-1">
              <FieldLabel
                htmlFor={String(field.name)}
                className="cursor-pointer font-normal"
              >
                {field.label}
              </FieldLabel>
              {field.description && (
                <FieldDescription>{field.description}</FieldDescription>
              )}
              <FieldError errors={fieldState.error ? [fieldState.error] : []} />
            </div>
          </div>
        </Field>
      )}
    />
  );
}
