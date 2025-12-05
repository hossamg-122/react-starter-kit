import { useSuspenseQuery } from '@tanstack/react-query';

import { DataTable } from '@/components';
import { PAGE_SIZE_OPTIONS } from '@/constants';
import { useFilters } from '@/hooks/use-filters';
import { sortByToState } from '@/lib/tableSortMapper';

import { organizationsQueryOptions, useColumns } from '../hooks';

export const OrganizationsPage = () => {
  const { filters } = useFilters();
  const { columns } = useColumns();

  const { offset = 0, limit = PAGE_SIZE_OPTIONS[0], sortBy } = filters;
  const sortingState = sortByToState(sortBy);

  const {
    data: { data },
  } = useSuspenseQuery(organizationsQueryOptions(filters));

  return (
    <DataTable
      data={data.data ?? []}
      columns={columns}
      pageCount={Math.ceil(data.count / limit)}
      pagination={{ pageIndex: Math.floor(offset / limit), pageSize: limit }}
      sorting={sortingState}
    />
  );
};
