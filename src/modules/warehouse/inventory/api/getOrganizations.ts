import { apiClient } from '@/lib/api';

import { type OrganizationsApiResponse } from '../types';

export const ORGANIZATIONS_LIST_QUERY_KEY = 'organizations-list';

export interface GetOrganizationsParams {
  limit?: number;
  offset?: number;
}

export const getOrganizations = async (
  params?: GetOrganizationsParams
): Promise<OrganizationsApiResponse> => {
  const response = await apiClient.get<OrganizationsApiResponse>(
    '/organizations',
    { params }
  );
  return response.data;
};
