import { useSuspenseQuery } from '@tanstack/react-query';
import { useSearch } from '@tanstack/react-router';

import { DataTable } from '@/components';
import { PAGE_SIZE_OPTIONS } from '@/constants';

import { Columns } from '../components/Columns';
import { organizationsQueryOptions } from '../hooks/useGetOrganizations';

export const OrganizationsPage = () => {
  const search = useSearch({ from: '/_authenticated/warehouse/inventory' });
  const { page = 1, limit = PAGE_SIZE_OPTIONS[0] } = search;
  const offset = (page - 1) * limit;

  const {
    data: { data },
  } = useSuspenseQuery(organizationsQueryOptions({ limit, offset }));

  return (
    <DataTable
      data={data.data ?? []}
      columns={Columns}
      pageCount={Math.ceil(data.count / limit)}
      pagination={{ pageIndex: page - 1, pageSize: limit }}
    />
  );
};
