import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import DashboardHeader from '../components/dashboard/DashboardHeader';
import SectionCard from '../components/shared/SectionCard';
import { createMembershipPlan } from '../features/plans/planApi';
import usePageTitle from '../hooks/usePageTitle';
import type { MembershipPlan } from '../interfaces/plan.interface';

const initialState: MembershipPlan = { benefits: [], description: '', duration: 30, planName: '', price: 0 };

const CreatePlanPage = (): JSX.Element => {
  usePageTitle('Create Plan | Gym OS');

  const navigate = useNavigate();
  const [benefits, setBenefits] = useState('');
  const [formState, setFormState] = useState<MembershipPlan>(initialState);

  return (
    <div>
      <DashboardHeader title="Create Plan" description="Build a pricing card for a new membership package." />
      <SectionCard title="Plan Details">
        <form className="grid gap-4" onSubmit={(event) => { event.preventDefault(); void createMembershipPlan({ ...formState, benefits: benefits.split(',').map((item) => item.trim()).filter(Boolean) }).then(() => navigate('/plans')); }}>
          <input required value={formState.planName} onChange={(event) => setFormState((current) => ({ ...current, planName: event.target.value }))} placeholder="Plan Name" className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
          <div className="grid gap-4 md:grid-cols-2">
            <input type="number" min="1" value={formState.duration} onChange={(event) => setFormState((current) => ({ ...current, duration: Number(event.target.value) }))} placeholder="Duration in days" className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
            <input type="number" min="0" value={formState.price} onChange={(event) => setFormState((current) => ({ ...current, price: Number(event.target.value) }))} placeholder="Price" className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
          </div>
          <textarea value={formState.description} onChange={(event) => setFormState((current) => ({ ...current, description: event.target.value }))} placeholder="Description" rows={4} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
          <input value={benefits} onChange={(event) => setBenefits(event.target.value)} placeholder="Benefits separated by commas" className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
          <button type="submit" className="w-fit rounded-2xl bg-primary px-5 py-3 font-semibold text-slate-950">Save Plan</button>
        </form>
      </SectionCard>
    </div>
  );
};

export default CreatePlanPage;
