import { useSuspenseQuery } from '@tanstack/react-query';

import { DataTable } from '@/components';
import { PAGE_SIZE_OPTIONS } from '@/constants';
import { useFilters } from '@/hooks/use-filters';
import { sortByToState, stateToSortBy } from '@/lib/tableSortMapper';

import { Columns } from '../components/Columns';
import { organizationsQueryOptions } from '../hooks/useGetOrganizations';

export const OrganizationsPage = () => {
  const { filters, setFilters } = useFilters();

  const { offset = 0, limit = PAGE_SIZE_OPTIONS[0], sortBy } = filters;
  const sortingState = sortByToState(sortBy);

  const {
    data: { data },
  } = useSuspenseQuery(organizationsQueryOptions(filters));

  return (
    <DataTable
      data={data.data ?? []}
      columns={Columns}
      pageCount={Math.ceil(data.count / limit)}
      pagination={{ pageIndex: Math.floor(offset / limit), pageSize: limit }}
      sorting={sortingState}
      onSortingChange={(updaterOrValue) => {
        const newSortingState =
          typeof updaterOrValue === 'function'
            ? updaterOrValue(sortingState)
            : updaterOrValue;
        return setFilters({ sortBy: stateToSortBy(newSortingState) });
      }}
    />
  );
};
