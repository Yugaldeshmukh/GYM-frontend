import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import DashboardHeader from '../components/dashboard/DashboardHeader';
import SectionCard from '../components/shared/SectionCard';
import { getMemberById, updateMember } from '../features/members/memberApi';
import usePageTitle from '../hooks/usePageTitle';
import type { Member } from '../interfaces/member.interface';

const EditMemberPage = (): JSX.Element => {
  usePageTitle('Edit Member | Gym OS');

  const navigate = useNavigate();
  const { id = '' } = useParams();
  const [formState, setFormState] = useState<Member | null>(null);

  useEffect(() => {
    if (id) {
      void getMemberById(id).then((response) => setFormState(response.data));
    }
  }, [id]);

  if (!formState) {
    return <SectionCard title="Loading">Loading member...</SectionCard>;
  }

  return (
    <div>
      <DashboardHeader title="Edit Member" description="Update member profile and membership lifecycle settings." />
      <SectionCard title="Edit Details">
        <form className="grid gap-4 md:grid-cols-2" onSubmit={(event) => { event.preventDefault(); void updateMember(id, formState).then(() => navigate(`/members/${id}`)); }}>
          {[
            ['name', 'Full Name'],
            ['email', 'Email Address'],
            ['phone', 'Phone Number'],
            ['profileImage', 'Profile Image URL'],
          ].map(([key, label]) => (
            <input key={key} value={(formState[key as keyof Member] as string) || ''} onChange={(event) => setFormState((current) => (current ? { ...current, [key]: event.target.value } : current))} placeholder={label} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
          ))}
          <input type="date" value={formState.joinDate.slice(0, 10)} onChange={(event) => setFormState((current) => (current ? { ...current, joinDate: event.target.value } : current))} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
          <input type="date" value={formState.expiryDate.slice(0, 10)} onChange={(event) => setFormState((current) => (current ? { ...current, expiryDate: event.target.value } : current))} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
          <select value={formState.status} onChange={(event) => setFormState((current) => (current ? { ...current, status: event.target.value as Member['status'] } : current))} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none">
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="expired">Expired</option>
          </select>
          <div className="md:col-span-2">
            <button type="submit" className="rounded-2xl bg-primary px-5 py-3 font-semibold text-slate-950">Update Member</button>
          </div>
        </form>
      </SectionCard>
    </div>
  );
};

export default EditMemberPage;
