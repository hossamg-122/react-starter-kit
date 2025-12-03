import { type ColumnDef } from '@tanstack/react-table';
import { MoreHorizontal } from 'lucide-react';

import {
  Button,
  Checkbox,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components';
import { formatDate } from '@/lib/utils';

import type { IOrganization } from '../types';

export const Columns: ColumnDef<IOrganization>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && 'indeterminate')
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'name',
    header: 'Name',
    cell: ({ getValue }) => (
      <div className="max-w-32 truncate text-left">{getValue<string>()}</div>
    ),
    enableHiding: false,
    enableSorting: false,
  },
  {
    accessorKey: 'slug',
    header: 'Slug',
    cell: ({ getValue }) => (
      <div className="max-w-32 truncate text-left">{getValue<string>()}</div>
    ),
    enableSorting: false,
  },

  { accessorKey: 'type', header: 'Type', enableSorting: false },
  { accessorKey: 'status', header: 'Status', enableSorting: false },
  {
    accessorKey: 'email',
    header: 'Email',
    enableSorting: false,
  },
  { accessorKey: 'phoneNumber', header: 'Phone', enableSorting: false },
  {
    accessorKey: 'taxId',
    header: 'Tax ID',
    enableSorting: false,
  },
  {
    accessorKey: 'createdAt',
    header: 'Created Date',
    cell: ({ getValue }) => {
      const date = new Date(getValue<number>());
      return <div>{formatDate(date, 'dd/MM/yyyy')}</div>;
    },
    enableSorting: false,
  },
  {
    id: 'actions',
    enableHiding: false,
    cell: ({ row }) => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuItem
            onClick={() => navigator.clipboard.writeText(row.original.id)}
          >
            Copy ID
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>View details</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
];
