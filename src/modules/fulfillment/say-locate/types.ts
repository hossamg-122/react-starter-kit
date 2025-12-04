import type { ApiResponse } from '@/lib/api';

export const OrganizationStatus = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  SUSPENDED: 'SUSPENDED',
};

export type OrganizationStatus =
  (typeof OrganizationStatus)[keyof typeof OrganizationStatus];

export const OrganizationType = {
  BRAND: 'BRAND',
  SYSTEM: 'SYSTEM',
};

export type OrganizationType =
  (typeof OrganizationType)[keyof typeof OrganizationType];

export interface IOrganization {
  id: string;
  name: string;
  slug: string;
  type: OrganizationType;
  description?: string;
  websiteUrl?: string;
  taxId?: string;
  email?: string;
  phoneNumber?: string;
  status: OrganizationStatus;
  createdAt: number;
  createdBy: string;
  updatedAt: number;
  updatedBy: string;
}

export interface IOrganizationsListResponse {
  data: IOrganization[];
  count: number;
}

export type OrganizationsApiResponse = ApiResponse<IOrganizationsListResponse>;
