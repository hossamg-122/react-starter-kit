import type {
  ColumnDef,
  OnChangeFn,
  RowData,
  SortingState,
} from '@tanstack/react-table';

export interface Option {
  label: string;
  value: string;
}
declare module '@tanstack/react-table' {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData extends RowData, TValue> {
    ColumnTitle?: string;
    label?: string;
    variant?: 'text' | 'select' | 'date' | 'number' | 'boolean';
    placeholder?: string;
    options?: Option[];
  }
}
export interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  pageCount?: number;
  pagination?: { pageIndex: number; pageSize: number };
  sorting?: SortingState;
  onSortingChange?: OnChangeFn<SortingState>;
}
