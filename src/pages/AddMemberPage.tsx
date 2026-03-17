import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import DashboardHeader from '../components/dashboard/DashboardHeader';
import SectionCard from '../components/shared/SectionCard';
import { createMember } from '../features/members/memberApi';
import usePageTitle from '../hooks/usePageTitle';
import type { Member } from '../interfaces/member.interface';

const initialState: Member = { email: '', expiryDate: '', joinDate: new Date().toISOString().slice(0, 10), name: '', phone: '', profileImage: '', status: 'active' };

const AddMemberPage = (): JSX.Element => {
  usePageTitle('Add Member | Gym OS');

  const navigate = useNavigate();
  const [formState, setFormState] = useState<Member>(initialState);

  return (
    <div>
      <DashboardHeader title="Add Member" description="Create a new member profile with membership dates and status." />
      <SectionCard title="Member Details">
        <form className="grid gap-4 md:grid-cols-2" onSubmit={(event) => { event.preventDefault(); void createMember(formState).then(() => navigate('/members')); }}>
          {[
            ['name', 'Full Name'],
            ['email', 'Email Address'],
            ['phone', 'Phone Number'],
            ['profileImage', 'Profile Image URL'],
          ].map(([key, label]) => (
            <input key={key} required={key !== 'profileImage'} value={formState[key as keyof Member] as string} onChange={(event) => setFormState((current) => ({ ...current, [key]: event.target.value }))} placeholder={label} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
          ))}
          <input type="date" required value={formState.joinDate} onChange={(event) => setFormState((current) => ({ ...current, joinDate: event.target.value }))} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
          <input type="date" required value={formState.expiryDate} onChange={(event) => setFormState((current) => ({ ...current, expiryDate: event.target.value }))} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
          <select value={formState.status} onChange={(event) => setFormState((current) => ({ ...current, status: event.target.value as Member['status'] }))} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none">
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="expired">Expired</option>
          </select>
          <div className="md:col-span-2">
            <button type="submit" className="rounded-2xl bg-primary px-5 py-3 font-semibold text-slate-950">Save Member</button>
          </div>
        </form>
      </SectionCard>
    </div>
  );
};

export default AddMemberPage;
