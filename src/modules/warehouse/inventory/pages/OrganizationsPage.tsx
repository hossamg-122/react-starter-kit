import { useSuspenseQuery } from '@tanstack/react-query';

import { DataTable } from '@/components';
import { PAGE_SIZE_OPTIONS } from '@/constants';
import { useFilters } from '@/hooks/use-filters';

import { Columns } from '../components/Columns';
import { organizationsQueryOptions } from '../hooks/useGetOrganizations';

export const OrganizationsPage = () => {
  const { filters } = useFilters();

  const { offset = 0, limit = PAGE_SIZE_OPTIONS[0] } = filters;

  const {
    data: { data },
  } = useSuspenseQuery(organizationsQueryOptions(filters));

  return (
    <DataTable
      data={data.data ?? []}
      columns={Columns}
      pageCount={Math.ceil(data.count / limit)}
      pagination={{ pageIndex: Math.floor(offset / limit), pageSize: limit }}
    />
  );
};
