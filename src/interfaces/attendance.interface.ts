import type { Member } from './member.interface';

export interface Attendance {
  _id?: string;
  checkInTime?: string;
  checkOutTime?: string;
  date: string;
  memberId: string | Member;
}
