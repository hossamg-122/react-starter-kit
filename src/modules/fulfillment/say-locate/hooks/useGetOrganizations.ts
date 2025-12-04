import { queryOptions } from '@tanstack/react-query';

import {
  getOrganizations,
  ORGANIZATIONS_LIST_QUERY_KEY,
  type OrganizationsFilters,
} from '../api';

export const organizationsQueryOptions = (params?: OrganizationsFilters) =>
  queryOptions({
    queryKey: [ORGANIZATIONS_LIST_QUERY_KEY, params],
    queryFn: () => getOrganizations(params),
  });
