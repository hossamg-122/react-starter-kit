import { z } from 'zod';
import type { UseFormReturn, FieldValues, Path } from 'react-hook-form';

export type FieldType =
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'tel'
  | 'url'
  | 'textarea'
  | 'select'
  | 'checkbox'
  | 'radio'
  | 'date'
  | 'time'
  | 'datetime-local'
  | 'datepicker'
  | 'file';

export interface SelectOption {
  label: string;
  value: string | number;
  disabled?: boolean;
}

export interface BaseFieldConfig<
  TFieldValues extends FieldValues = FieldValues,
> {
  name: Path<TFieldValues>;
  label: string;
  type: FieldType;
  placeholder?: string;
  description?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  defaultValue?: unknown;
}

export interface TextFieldConfig<TFieldValues extends FieldValues = FieldValues>
  extends BaseFieldConfig<TFieldValues> {
  type: 'text' | 'email' | 'password' | 'tel' | 'url' | 'number';
  maxLength?: number;
  minLength?: number;
  pattern?: string;
  autoComplete?: string;
}

export interface TextareaFieldConfig<
  TFieldValues extends FieldValues = FieldValues,
> extends BaseFieldConfig<TFieldValues> {
  type: 'textarea';
  rows?: number;
  maxLength?: number;
}

export interface SelectFieldConfig<
  TFieldValues extends FieldValues = FieldValues,
> extends BaseFieldConfig<TFieldValues> {
  type: 'select';
  options: SelectOption[];
  multiple?: boolean;
}

export interface CheckboxFieldConfig<
  TFieldValues extends FieldValues = FieldValues,
> extends BaseFieldConfig<TFieldValues> {
  type: 'checkbox';
}

export interface RadioFieldConfig<
  TFieldValues extends FieldValues = FieldValues,
> extends BaseFieldConfig<TFieldValues> {
  type: 'radio';
  options: SelectOption[];
}

export interface DateFieldConfig<TFieldValues extends FieldValues = FieldValues>
  extends BaseFieldConfig<TFieldValues> {
  type: 'date' | 'time' | 'datetime-local';
  min?: string;
  max?: string;
}

export interface DatePickerFieldConfig<
  TFieldValues extends FieldValues = FieldValues,
> extends BaseFieldConfig<TFieldValues> {
  type: 'datepicker';
  fromDate?: Date;
  toDate?: Date;
  disabledDates?: Date[];
  dateFormat?: string;
}

export interface FileFieldConfig<TFieldValues extends FieldValues = FieldValues>
  extends BaseFieldConfig<TFieldValues> {
  type: 'file';
  accept?: string;
  multiple?: boolean;
}

export type FieldConfig<TFieldValues extends FieldValues = FieldValues> =
  | TextFieldConfig<TFieldValues>
  | TextareaFieldConfig<TFieldValues>
  | SelectFieldConfig<TFieldValues>
  | CheckboxFieldConfig<TFieldValues>
  | RadioFieldConfig<TFieldValues>
  | DateFieldConfig<TFieldValues>
  | DatePickerFieldConfig<TFieldValues>
  | FileFieldConfig<TFieldValues>;

export interface FormEngineProps<
  TFieldValues extends FieldValues = FieldValues,
> {
  fields: FieldConfig<TFieldValues>[];
  schema: z.ZodType<TFieldValues>;
  onSubmit: (data: TFieldValues) => void | Promise<void>;
  defaultValues?: Partial<TFieldValues>;
  mode?: 'create' | 'update';
  submitButtonText?: string;
  isSubmitting?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export interface FormFieldProps<
  TFieldValues extends FieldValues = FieldValues,
> {
  field: FieldConfig<TFieldValues>;
  form: UseFormReturn<TFieldValues>;
}
