export interface ApiErrorDetails {
  message?: string[];
  error?: string;
  statusCode?: number;
}

export interface ApiError {
  code: string;
  message?: string;
  details?: ApiErrorDetails;
}

export interface ApiResponse<T = unknown> {
  error?: ApiError;
  data: T;
}

export interface ApiErrorResponse {
  error: ApiError;
  data: null;
}

export interface IOrganization {
  id: string;
  name: string;
  slug: string;
  status: string;
  type: string;
}
export interface IRole {
  id: string;
  name: string;
}

export interface IOrganizationMembership {
  role: IRole;
  organization: IOrganization;
}

export interface IUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  language: string;
  phoneNumber: string | null;
  isSuperAdmin: boolean;
  status: string;
  organizationMemberships: IOrganizationMembership[];
  createdAt: string;
}
