import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import DashboardHeader from '../components/dashboard/DashboardHeader';
import SectionCard from '../components/shared/SectionCard';
import { getMembershipPlanById, updateMembershipPlan } from '../features/plans/planApi';
import usePageTitle from '../hooks/usePageTitle';
import type { MembershipPlan } from '../interfaces/plan.interface';

const EditPlanPage = (): JSX.Element => {
  usePageTitle('Edit Plan | Gym OS');

  const navigate = useNavigate();
  const { id = '' } = useParams();
  const [benefits, setBenefits] = useState('');
  const [formState, setFormState] = useState<MembershipPlan | null>(null);

  useEffect(() => {
    if (id) {
      void getMembershipPlanById(id).then((response) => {
        setFormState(response.data);
        setBenefits(response.data.benefits.join(', '));
      });
    }
  }, [id]);

  if (!formState) {
    return <SectionCard title="Loading">Loading plan...</SectionCard>;
  }

  return (
    <div>
      <DashboardHeader title="Edit Plan" description="Update pricing, duration, and plan benefits." />
      <SectionCard title="Plan Details">
        <form className="grid gap-4" onSubmit={(event) => { event.preventDefault(); void updateMembershipPlan(id, { ...formState, benefits: benefits.split(',').map((item) => item.trim()).filter(Boolean) }).then(() => navigate('/plans')); }}>
          <input value={formState.planName} onChange={(event) => setFormState((current) => (current ? { ...current, planName: event.target.value } : current))} placeholder="Plan Name" className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
          <div className="grid gap-4 md:grid-cols-2">
            <input type="number" min="1" value={formState.duration} onChange={(event) => setFormState((current) => (current ? { ...current, duration: Number(event.target.value) } : current))} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
            <input type="number" min="0" value={formState.price} onChange={(event) => setFormState((current) => (current ? { ...current, price: Number(event.target.value) } : current))} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
          </div>
          <textarea value={formState.description || ''} onChange={(event) => setFormState((current) => (current ? { ...current, description: event.target.value } : current))} rows={4} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
          <input value={benefits} onChange={(event) => setBenefits(event.target.value)} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
          <button type="submit" className="w-fit rounded-2xl bg-primary px-5 py-3 font-semibold text-slate-950">Update Plan</button>
        </form>
      </SectionCard>
    </div>
  );
};

export default EditPlanPage;
