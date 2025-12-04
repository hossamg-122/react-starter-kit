import type { Column } from '@tanstack/react-table';
import { ListFilter } from 'lucide-react';
import { useState } from 'react';

import { Popover, PopoverContent, PopoverTrigger } from '../ui';
import { ColumnSelectFilter } from './ColumnSelectFilter';
import { ColumnTextFilter } from './ColumnTextFilter';

interface ColumnFilterProps<TData> {
  column: Column<TData>;
}

export function ColumnFilter<TData>({ column }: ColumnFilterProps<TData>) {
  const [open, setOpen] = useState(false);
  const { variant } = column.columnDef.meta ?? {};

  const onSelect = (value: string | undefined) => {
    setOpen(false);
    column.setFilterValue(value);
  };

  const displayFilter = () => {
    switch (variant) {
      case 'select':
        return <ColumnSelectFilter column={column} onSelect={onSelect} />;
      case 'text':
        return <ColumnTextFilter column={column} />;
      default:
        return;
    }
  };
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <ListFilter className="ms-1 cursor-pointer" size={14} />
      </PopoverTrigger>
      <PopoverContent className="w-50 p-0">{displayFilter()}</PopoverContent>
    </Popover>
  );
}
