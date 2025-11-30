import { queryOptions } from '@tanstack/react-query';

import {
  getOrganizations,
  type GetOrganizationsParams,
  ORGANIZATIONS_LIST_QUERY_KEY,
} from '../api';

export const organizationsQueryOptions = (params?: GetOrganizationsParams) =>
  queryOptions({
    queryKey: [ORGANIZATIONS_LIST_QUERY_KEY, params],
    queryFn: () => getOrganizations(params),
  });
