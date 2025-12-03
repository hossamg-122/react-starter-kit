import { type ColumnDef } from '@tanstack/react-table';
import { MoreHorizontal } from 'lucide-react';

import {
  Button,
  Checkbox,
  ColumnHeader,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components';
import { formatDate } from '@/lib/utils';

import type { IOrganization } from '../types';
import { StatusBadge } from './StatusBadge';

export const Columns: ColumnDef<IOrganization>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        className="me-1"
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
    header: ({ column }) => <ColumnHeader column={column} title="Name" />,
    cell: ({ getValue }) => (
      <div className="text-left">{getValue<string>()}</div>
    ),
    enableHiding: false,
    enableSorting: false,
  },
  {
    accessorKey: 'slug',
    header: ({ column }) => <ColumnHeader column={column} title="Slug" />,
    cell: ({ getValue }) => (
      <div className="text-left">{getValue<string>()}</div>
    ),
    enableSorting: false,
  },

  {
    accessorKey: 'type',
    header: ({ column }) => <ColumnHeader column={column} title="Type" />,
    enableSorting: false,
  },
  {
    accessorKey: 'status',
    header: ({ column }) => <ColumnHeader column={column} title="Status" />,
    cell: ({ getValue }) => <StatusBadge status={getValue<string>()} />,
    enableSorting: false,
  },
  {
    accessorKey: 'email',
    header: ({ column }) => <ColumnHeader column={column} title="Email" />,
    enableSorting: false,
  },
  {
    accessorKey: 'phoneNumber',
    header: ({ column }) => <ColumnHeader column={column} title="Phone" />,
    enableSorting: false,
    meta: { title: 'Phone' },
  },
  {
    accessorKey: 'taxId',
    header: ({ column }) => <ColumnHeader column={column} title="Tax ID" />,
    enableSorting: false,
    meta: { title: 'Tax ID' },
  },
  {
    accessorKey: 'createdAt',
    header: ({ column }) => (
      <ColumnHeader column={column} title="Created Date" />
    ),
    cell: ({ getValue }) => {
      const date = new Date(getValue<number>());
      return <div>{formatDate(date, 'dd/MM/yyyy')}</div>;
    },
    enableSorting: false,
    meta: { title: 'Created Date' },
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
