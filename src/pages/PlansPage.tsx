import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

import DashboardHeader from '../components/dashboard/DashboardHeader';
import EmptyState from '../components/shared/EmptyState';
import SectionCard from '../components/shared/SectionCard';
import { deleteMembershipPlan, getMembershipPlans } from '../features/plans/planApi';
import usePageTitle from '../hooks/usePageTitle';
import type { MembershipPlan } from '../interfaces/plan.interface';
import { formatCurrency } from '../utils/formatCurrency';

const PlansPage = (): JSX.Element => {
  usePageTitle('Plans | Gym OS');

  const [plans, setPlans] = useState<MembershipPlan[]>([]);

  const loadPlans = async (): Promise<void> => {
    const response = await getMembershipPlans();
    setPlans(response.data);
  };

  useEffect(() => {
    void loadPlans();
  }, []);

  return (
    <div>
      <DashboardHeader title="Membership Plans" description="Present your pricing strategy with clear plan durations, benefits, and descriptions." />
      <div className="mb-6">
        <Link to="/plans/new" className="inline-flex rounded-2xl bg-primary px-5 py-3 font-semibold text-slate-950">Create Plan</Link>
      </div>
      {plans.length ? (
        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <SectionCard key={plan._id} title={plan.planName}>
              <p className="text-3xl font-bold text-white">{formatCurrency(plan.price)}</p>
              <p className="mt-1 text-sm text-slate-400">{plan.duration} days</p>
              <p className="mt-4 text-sm text-slate-300">{plan.description}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                {plan.benefits.map((benefit) => (
                  <li key={benefit}>• {benefit}</li>
                ))}
              </ul>
              <div className="mt-6 flex gap-3">
                <Link to={`/plans/${plan._id}/edit`} className="text-accent">Edit</Link>
                <button type="button" className="text-rose-400" onClick={() => { if (plan._id) { void deleteMembershipPlan(plan._id).then(loadPlans); } }}>Delete</button>
              </div>
            </SectionCard>
          ))}
        </div>
      ) : (
        <EmptyState description="Plans will appear here once you create your first pricing tier." />
      )}
    </div>
  );
};

export default PlansPage;
