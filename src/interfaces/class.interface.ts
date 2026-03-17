import type { Member } from './member.interface';
import type { Trainer } from './trainer.interface';

export interface ClassSchedule {
  _id?: string;
  capacity: number;
  className: string;
  endTime: string;
  members: Array<string | Member>;
  startTime: string;
  trainerId: string | Trainer;
}
