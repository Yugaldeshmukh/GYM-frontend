import type { MembershipPlan } from './plan.interface';

export type MemberStatus = 'active' | 'inactive' | 'expired';

export interface Member {
  _id?: string;
  email: string;
  expiryDate: string;
  joinDate: string;
  membershipPlan?: string | MembershipPlan;
  name: string;
  phone: string;
  profileImage?: string;
  status: MemberStatus;
}

export interface MemberFilters {
  search?: string;
  status?: MemberStatus | '';
}
