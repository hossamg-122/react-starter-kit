import type { FieldValues } from 'react-hook-form';

import {
  CheckboxField,
  DatePickerField,
  DateTimeField,
  SelectField,
  TextareaField,
  TextField,
} from './fields';
import type { FormFieldProps } from './types';

export function FormField<TFieldValues extends FieldValues = FieldValues>({
  field,
  form,
}: FormFieldProps<TFieldValues>) {
  switch (field.type) {
    case 'text':
    case 'email':
    case 'password':
    case 'tel':
    case 'url':
    case 'number':
      return <TextField field={field} form={form} />;

    case 'date':
    case 'time':
    case 'datetime-local':
      return <DateTimeField field={field} form={form} />;

    case 'textarea':
      return <TextareaField field={field} form={form} />;

    case 'checkbox':
      return <CheckboxField field={field} form={form} />;

    case 'select':
      return <SelectField field={field} form={form} />;

    case 'datepicker':
      return <DatePickerField field={field} form={form} />;

    default:
      return null;
  }
}
