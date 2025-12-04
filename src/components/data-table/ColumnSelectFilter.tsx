import type { Column } from '@tanstack/react-table';
import clsx from 'clsx';

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '../ui';

interface ColumnSelectFilterProps<TData> {
  column: Column<TData>;
  onSelect: (value: string | undefined) => void;
}
export function ColumnSelectFilter<TData>({
  column,
  onSelect,
}: ColumnSelectFilterProps<TData>) {
  const { placeholder, options } = column.columnDef.meta ?? {};

  return (
    <Command>
      <CommandInput placeholder={placeholder} />
      <CommandList className="max-h-full">
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup className="max-h-[300px] scroll-py-1 overflow-x-hidden overflow-y-auto">
          {options?.length &&
            options.map((option) => {
              const isSelected = column.getFilterValue() === option.value;
              return (
                <CommandItem
                  className={clsx('truncate', {
                    'text-primary data-[selected=true]:text-primary':
                      isSelected,
                  })}
                  key={option.value}
                  onSelect={() => onSelect(option.value)}
                >
                  {option.label}
                </CommandItem>
              );
            })}
        </CommandGroup>
        {!!column.getFilterValue() && (
          <>
            <CommandSeparator />
            <CommandGroup>
              <CommandItem
                onSelect={() => onSelect(undefined)}
                className="justify-center text-center"
              >
                Clear filters
              </CommandItem>
            </CommandGroup>
          </>
        )}
      </CommandList>
    </Command>
  );
}
