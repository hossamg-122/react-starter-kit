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
export type Language = 'EN' | 'AR';
export interface IUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  language: Language;
  phoneNumber: string | null;
  isSuperAdmin: boolean;
  status: string;
  organizationMemberships: IOrganizationMembership[];
  createdAt: string;
}
