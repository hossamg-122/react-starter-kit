import { type ColumnDef } from '@tanstack/react-table';
import { MoreHorizontal } from 'lucide-react';
import { useTranslation } from 'react-i18next';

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

import { StatusBadge } from '../components/StatusBadge';
import { type IOrganization, OrganizationStatus } from '../types';

export const useColumns = () => {
  const { t } = useTranslation();

  const columns: ColumnDef<IOrganization>[] = [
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
      enableColumnFilter: false,
    },
    {
      accessorKey: 'name',
      header: ({ column }) => (
        <ColumnHeader column={column} title={t('sayLocate.name')} />
      ),

      enableHiding: false,
      enableSorting: false,
      enableColumnFilter: true,
      meta: {
        columnTitle: t('sayLocate.name'),
        variant: 'text',
        placeholder: t('sayLocate.filterByName'),
      },
    },
    {
      accessorKey: 'slug',
      header: ({ column }) => (
        <ColumnHeader column={column} title={t('sayLocate.slug')} />
      ),

      enableSorting: false,
      enableColumnFilter: true,
      meta: {
        columnTitle: t('sayLocate.slug'),
        variant: 'text',
        placeholder: t('sayLocate.filterBySlug'),
      },
    },

    {
      accessorKey: 'type',
      header: ({ column }) => (
        <ColumnHeader column={column} title={t('sayLocate.type')} />
      ),
      enableSorting: false,
      enableColumnFilter: false,
      meta: {
        columnTitle: t('sayLocate.type'),
      },
    },
    {
      accessorKey: 'status',
      header: ({ column }) => (
        <ColumnHeader column={column} title={t('sayLocate.status')} />
      ),
      cell: ({ getValue }) => <StatusBadge status={getValue<string>()} />,
      enableSorting: false,
      enableColumnFilter: true,
      meta: {
        columnTitle: t('sayLocate.status'),
        variant: 'select',
        placeholder: t('sayLocate.selectStatus'),
        options: Object.values(OrganizationStatus).map((status) => ({
          label: status,
          value: status,
        })),
      },
    },
    {
      accessorKey: 'email',
      header: ({ column }) => (
        <ColumnHeader column={column} title={t('sayLocate.email')} />
      ),

      enableSorting: false,
      enableColumnFilter: true,
      meta: {
        columnTitle: t('sayLocate.email'),
        variant: 'text',
        placeholder: t('sayLocate.filterByEmail'),
      },
    },
    {
      accessorKey: 'phoneNumber',
      header: ({ column }) => (
        <ColumnHeader column={column} title={t('sayLocate.phone')} />
      ),
      enableSorting: false,
      enableColumnFilter: true,
      meta: {
        columnTitle: t('sayLocate.phone'),
        variant: 'text',
        placeholder: t('sayLocate.filterByPhone'),
      },
    },
    {
      accessorKey: 'taxId',
      header: ({ column }) => (
        <ColumnHeader column={column} title={t('sayLocate.taxId')} />
      ),

      enableSorting: false,
      meta: {
        columnTitle: t('sayLocate.taxId'),
        variant: 'text',
        placeholder: t('sayLocate.filterByTaxId'),
      },
      enableColumnFilter: true,
    },
    {
      accessorKey: 'createdAt',
      header: ({ column }) => (
        <ColumnHeader column={column} title={t('sayLocate.createdDate')} />
      ),
      cell: ({ getValue }) => {
        const date = new Date(getValue<number>());
        return <div>{formatDate(date, 'dd/MM/yyyy')}</div>;
      },
      enableSorting: false,
      enableColumnFilter: false,
      meta: { columnTitle: t('sayLocate.createdDate') },
    },
    {
      id: 'actions',
      enableHiding: false,
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">{t('sayLocate.openMenu')}</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>{t('sayLocate.actions')}</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(row.original.id)}
            >
              {t('sayLocate.copyId')}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>{t('sayLocate.viewDetails')}</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];
  return { columns };
};
