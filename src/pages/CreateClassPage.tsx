import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import DashboardHeader from '../components/dashboard/DashboardHeader';
import SectionCard from '../components/shared/SectionCard';
import { createClass } from '../features/classes/classApi';
import { getMembers } from '../features/members/memberApi';
import { getTrainers } from '../features/trainers/trainerApi';
import usePageTitle from '../hooks/usePageTitle';
import type { ClassSchedule } from '../interfaces/class.interface';
import type { Member } from '../interfaces/member.interface';
import type { Trainer } from '../interfaces/trainer.interface';

const initialState: ClassSchedule = { capacity: 10, className: '', endTime: '', members: [], startTime: '', trainerId: '' };

const CreateClassPage = (): JSX.Element => {
  usePageTitle('Create Class | Gym OS');

  const navigate = useNavigate();
  const [formState, setFormState] = useState<ClassSchedule>(initialState);
  const [members, setMembers] = useState<Member[]>([]);
  const [trainers, setTrainers] = useState<Trainer[]>([]);

  useEffect(() => {
    void getMembers().then((response) => setMembers(response.data));
    void getTrainers().then((response) => setTrainers(response.data));
  }, []);

  return (
    <div>
      <DashboardHeader title="Create Class" description="Set up a new session with trainer, times, and capacity." />
      <SectionCard title="Class Details">
        <form className="grid gap-4" onSubmit={(event) => { event.preventDefault(); void createClass(formState).then(() => navigate('/classes')); }}>
          <input value={formState.className} onChange={(event) => setFormState((current) => ({ ...current, className: event.target.value }))} placeholder="Class Name" className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
          <div className="grid gap-4 md:grid-cols-2">
            <select value={String(formState.trainerId)} onChange={(event) => setFormState((current) => ({ ...current, trainerId: event.target.value }))} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none">
              <option value="">Select Trainer</option>
              {trainers.map((trainer) => (
                <option key={trainer._id} value={trainer._id}>
                  {trainer.name}
                </option>
              ))}
            </select>
            <input type="number" min="1" value={formState.capacity} onChange={(event) => setFormState((current) => ({ ...current, capacity: Number(event.target.value) }))} placeholder="Capacity" className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <input type="datetime-local" value={formState.startTime} onChange={(event) => setFormState((current) => ({ ...current, startTime: event.target.value }))} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
            <input type="datetime-local" value={formState.endTime} onChange={(event) => setFormState((current) => ({ ...current, endTime: event.target.value }))} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
          </div>
          <select multiple value={formState.members as string[]} onChange={(event) => setFormState((current) => ({ ...current, members: Array.from(event.target.selectedOptions).map((option) => option.value) }))} className="min-h-40 rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none">
            {members.map((member) => (
              <option key={member._id} value={member._id}>
                {member.name}
              </option>
            ))}
          </select>
          <button type="submit" className="w-fit rounded-2xl bg-primary px-5 py-3 font-semibold text-slate-950">Save Class</button>
        </form>
      </SectionCard>
    </div>
  );
};

export default CreateClassPage;
