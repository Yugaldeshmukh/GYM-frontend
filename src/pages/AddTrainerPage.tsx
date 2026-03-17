import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import DashboardHeader from '../components/dashboard/DashboardHeader';
import SectionCard from '../components/shared/SectionCard';
import { createTrainer } from '../features/trainers/trainerApi';
import usePageTitle from '../hooks/usePageTitle';
import type { Trainer } from '../interfaces/trainer.interface';

const initialState: Trainer = { email: '', experience: 0, name: '', phone: '', salary: 0, specialization: '' };

const AddTrainerPage = (): JSX.Element => {
  usePageTitle('Add Trainer | Gym OS');

  const navigate = useNavigate();
  const [formState, setFormState] = useState<Trainer>(initialState);

  return (
    <div>
      <DashboardHeader title="Add Trainer" description="Create a trainer profile for the gym roster." />
      <SectionCard title="Trainer Details">
        <form className="grid gap-4 md:grid-cols-2" onSubmit={(event) => { event.preventDefault(); void createTrainer(formState).then(() => navigate('/trainers')); }}>
          {[
            ['name', 'Full Name'],
            ['email', 'Email Address'],
            ['phone', 'Phone Number'],
            ['specialization', 'Specialization'],
          ].map(([key, label]) => (
            <input key={key} required value={formState[key as keyof Trainer] as string} onChange={(event) => setFormState((current) => ({ ...current, [key]: event.target.value }))} placeholder={label} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
          ))}
          <input type="number" min="0" value={formState.experience} onChange={(event) => setFormState((current) => ({ ...current, experience: Number(event.target.value) }))} placeholder="Experience" className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
          <input type="number" min="0" value={formState.salary} onChange={(event) => setFormState((current) => ({ ...current, salary: Number(event.target.value) }))} placeholder="Salary" className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
          <div className="md:col-span-2">
            <button type="submit" className="rounded-2xl bg-primary px-5 py-3 font-semibold text-slate-950">Save Trainer</button>
          </div>
        </form>
      </SectionCard>
    </div>
  );
};

export default AddTrainerPage;
