import type { Column } from '@tanstack/react-table';
import clsx from 'clsx';
import {
  ArrowDownUp,
  ArrowDownWideNarrow,
  ArrowUpNarrowWide,
} from 'lucide-react';

import { ColumnFilter } from './ColumnFilter';

interface ColumnHeaderProps<TData> {
  title: string;
  column: Column<TData>;
  className?: string;
}

export function ColumnHeader<TData>({
  title,
  column,
  className,
}: ColumnHeaderProps<TData>) {
  return (
    <div className={clsx('flex items-center gap-2', className)}>
      <span>{title}</span>
      {column.getCanSort() && (
        <div
          onClick={column.getToggleSortingHandler()}
          className="cursor-pointer"
        >
          {{
            asc: <ArrowUpNarrowWide size={16} />,
            desc: <ArrowDownWideNarrow size={16} />,
            false: <ArrowDownUp size={16} />,
          }[column.getIsSorted() as string] ?? null}
        </div>
      )}
      {column.getCanFilter() && <ColumnFilter column={column} />}
    </div>
  );
}
