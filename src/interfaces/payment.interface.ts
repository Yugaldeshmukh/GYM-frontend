import type { Member } from './member.interface';
import type { MembershipPlan } from './plan.interface';

export type PaymentMethod = 'cash' | 'card' | 'upi' | 'bank_transfer';

export interface Payment {
  _id?: string;
  amount: number;
  memberId: string | Member;
  paymentDate: string;
  paymentMethod: PaymentMethod;
  planId?: string | MembershipPlan;
  transactionId?: string;
}
