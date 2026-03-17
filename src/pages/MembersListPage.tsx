import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

import DashboardHeader from '../components/dashboard/DashboardHeader';
import DataTable from '../components/shared/DataTable';
import EmptyState from '../components/shared/EmptyState';
import SectionCard from '../components/shared/SectionCard';
import { deleteMember, getMembers } from '../features/members/memberApi';
import usePageTitle from '../hooks/usePageTitle';
import type { Member, MemberFilters } from '../interfaces/member.interface';

const MembersListPage = (): JSX.Element => {
  usePageTitle('Members | Gym OS');

  const [filters, setFilters] = useState<MemberFilters>({ search: '', status: '' });
  const [members, setMembers] = useState<Member[]>([]);

  const loadMembers = async (): Promise<void> => {
    const response = await getMembers(filters);
    setMembers(response.data);
  };

  useEffect(() => {
    void loadMembers();
  }, [filters.search, filters.status]);

  return (
    <div>
      <DashboardHeader title="Members Management" description="Search, filter, and manage the full membership roster from a single table." />
      <SectionCard title="Filters">
        <div className="grid gap-4 md:grid-cols-[2fr,1fr,auto]">
          <input value={filters.search || ''} onChange={(event) => setFilters((current) => ({ ...current, search: event.target.value }))} placeholder="Search by name, email, or phone" className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
          <select value={filters.status || ''} onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value as MemberFilters['status'] }))} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none">
            <option value="">All Statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="expired">Expired</option>
          </select>
          <Link to="/members/new" className="inline-flex items-center justify-center rounded-2xl bg-primary px-5 py-3 font-semibold text-slate-950">Add Member</Link>
        </div>
      </SectionCard>
      <div className="mt-6">
        <SectionCard title="Member Directory">
          {members.length ? (
            <DataTable
              rows={members}
              columns={[
                { key: 'member', label: 'Member', render: (member) => <div><p className="font-semibold text-white">{member.name}</p><p className="text-xs text-slate-400">{member.email}</p></div> },
                { key: 'plan', label: 'Plan', render: (member) => (typeof member.membershipPlan === 'string' ? member.membershipPlan : member.membershipPlan?.planName || 'Not assigned') },
                { key: 'status', label: 'Status', render: (member) => member.status },
                { key: 'expiry', label: 'Expiry', render: (member) => new Date(member.expiryDate).toLocaleDateString() },
                {
                  key: 'actions',
                  label: 'Actions',
                  render: (member) => (
                    <div className="flex gap-3">
                      <Link to={`/members/${member._id}`} className="text-accent">View</Link>
                      <Link to={`/members/${member._id}/edit`} className="text-primary">Edit</Link>
                      <button type="button" className="text-rose-400" onClick={() => { if (member._id) { void deleteMember(member._id).then(loadMembers); } }}>Delete</button>
                    </div>
                  ),
                },
              ]}
            />
          ) : (
            <EmptyState description="No members match the current filters." />
          )}
        </SectionCard>
      </div>
    </div>
  );
};

export default MembersListPage;
