import { apiClient, type Filters } from '@/lib/api';

import { type IOrganization, type OrganizationsApiResponse } from '../types';

export const ORGANIZATIONS_LIST_QUERY_KEY = 'organizations-list';

export type OrganizationsFilters = Filters<IOrganization>;

export const getOrganizations = async (
  params?: OrganizationsFilters
): Promise<OrganizationsApiResponse> => {
  const response = await apiClient.get<OrganizationsApiResponse>(
    '/organizations',
    { params }
  );
  return response.data;
};
