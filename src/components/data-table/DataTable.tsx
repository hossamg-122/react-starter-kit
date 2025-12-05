'use no memo';
import {
  type ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  useReactTable,
  type VisibilityState,
} from '@tanstack/react-table';
import { useState } from 'react';

import { TablePagination } from '@/components';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui';
import { PAGE_SIZE_OPTIONS } from '@/constants';
import { useFilters } from '@/hooks/use-filters';
import { stateToSortBy } from '@/lib/tableSortMapper';

import { ColumnVisibility } from './ColumnVisability';
import type { DataTableProps } from './types';

export function DataTable<TData, TValue>({
  columns,
  data,
  pageCount,
  pagination = { pageIndex: 0, pageSize: PAGE_SIZE_OPTIONS[0] },
  sorting = [],
}: DataTableProps<TData, TValue>) {
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState({});
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const { setFilters } = useFilters();

  const table = useReactTable({
    data,
    columns,
    pageCount: pageCount ?? -1,
    state: {
      pagination,
      columnVisibility,
      rowSelection,
      sorting,
      columnFilters,
    },
    onPaginationChange: (updater) => {
      const newState =
        typeof updater === 'function' ? updater(pagination) : updater;
      setFilters({
        offset: newState.pageIndex * newState.pageSize,
        limit: newState.pageSize,
      });
    },
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onSortingChange: (updaterOrValue) => {
      const newSortingState =
        typeof updaterOrValue === 'function'
          ? updaterOrValue(sorting)
          : updaterOrValue;
      return setFilters({ sortBy: stateToSortBy(newSortingState) });
    },
    onColumnFiltersChange: (updaterOrValue) => {
      const newState =
        typeof updaterOrValue === 'function'
          ? updaterOrValue(columnFilters)
          : updaterOrValue;
      setColumnFilters(newState);

      const allFilterColumns = columns
        .map((col) => ('accessorKey' in col ? col.accessorKey : col.id))
        .filter(Boolean) as string[];

      const filterParams = allFilterColumns.reduce(
        (acc, columnId) => {
          const filter = newState.find((f) => f.id === columnId);

          acc[columnId] = filter?.value;
          return acc;
        },
        {} as Record<string, unknown>
      );

      setFilters(filterParams);
    },
    manualPagination: true,
    manualSorting: true,
    manualFiltering: true,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div>
      <ColumnVisibility table={table} />

      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder ? null : (
                        <div>
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                        </div>
                      )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      ) ?? '-'}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <TablePagination table={table} />
    </div>
  );
}
