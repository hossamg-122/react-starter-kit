import { type ColumnDef } from '@tanstack/react-table';
import { MoreHorizontal } from 'lucide-react';

import {
  Button,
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
    accessorKey: 'name',
    header: 'Name',
    cell: ({ getValue }) => (
      <div className="max-w-32 truncate text-left">{getValue<string>()}</div>
    ),
    enableHiding: false,
  },
  {
    accessorKey: 'slug',
    header: 'Slug',
    cell: ({ getValue }) => (
      <div className="max-w-32 truncate text-left">{getValue<string>()}</div>
    ),
  },

  { accessorKey: 'type', header: 'Type' },
  { accessorKey: 'status', header: 'Status' },
  {
    accessorKey: 'email',
    header: 'Email',
  },
  { accessorKey: 'phoneNumber', header: 'Phone' },
  {
    accessorKey: 'taxId',
    header: 'Tax ID',
  },
  {
    accessorKey: 'createdAt',
    header: 'Created Date',
    cell: ({ getValue }) => {
      const date = new Date(getValue<number>());
      return <div>{formatDate(date, 'dd/MM/yyyy')}</div>;
    },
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
