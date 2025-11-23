import { CalendarIcon } from 'lucide-react';
import type { FieldValues } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import { Button } from '@/components';
import { Calendar } from '@/components/ui/form/calendar';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@/components/ui/form/field';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { cn, formatDate } from '@/lib/utils';

import type { DatePickerFieldConfig, FormFieldProps } from '../types';

export function DatePickerField<
  TFieldValues extends FieldValues = FieldValues,
>({ field, form }: FormFieldProps<TFieldValues>) {
  const datePickerField = field as DatePickerFieldConfig<TFieldValues>;

  return (
    <Controller
      control={form.control}
      name={field.name}
      render={({ field: formField, fieldState }) => (
        <Field className={field.className}>
          <FieldLabel required={field.required}>{field.label}</FieldLabel>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  'w-full pl-3 text-left font-normal',
                  !formField.value && 'text-muted-foreground'
                )}
                disabled={field.disabled}
              >
                {formField.value ? (
                  formatDate(
                    formField.value,
                    datePickerField.dateFormat || 'PPP'
                  )
                ) : (
                  <span>{field.placeholder || 'Pick a date'}</span>
                )}
                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={formField.value}
                onSelect={formField.onChange}
                disabled={(date) => {
                  if (
                    datePickerField.fromDate &&
                    date < datePickerField.fromDate
                  ) {
                    return true;
                  }
                  if (datePickerField.toDate && date > datePickerField.toDate) {
                    return true;
                  }
                  if (datePickerField.disabledDates) {
                    return datePickerField.disabledDates.some(
                      (disabledDate) =>
                        date.toDateString() === disabledDate.toDateString()
                    );
                  }
                  return false;
                }}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          {field.description && (
            <FieldDescription>{field.description}</FieldDescription>
          )}
          <FieldError errors={fieldState.error ? [fieldState.error] : []} />
        </Field>
      )}
    />
  );
}
