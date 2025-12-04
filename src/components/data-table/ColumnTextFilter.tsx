import type { Column } from '@tanstack/react-table';
import { useEffect, useState } from 'react';

import { Input } from '../ui';

interface ColumnSelectFilterProps<TData> {
  column: Column<TData>;
}
export function ColumnTextFilter<TData>({
  column,
}: ColumnSelectFilterProps<TData>) {
  const [value, setValue] = useState<string>(
    (column.getFilterValue() as string) ?? ''
  );
  useEffect(() => {
    const timeout = setTimeout(() => {
      column.setFilterValue(value || undefined);
    }, 500);

    return () => clearTimeout(timeout);
  }, [value, column]);
  const { placeholder } = column.columnDef.meta ?? {};

  return (
    <div className="p-2">
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}
