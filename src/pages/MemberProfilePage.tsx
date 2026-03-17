import { Link, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

import DashboardHeader from '../components/dashboard/DashboardHeader';
import SectionCard from '../components/shared/SectionCard';
import { getMemberById } from '../features/members/memberApi';
import usePageTitle from '../hooks/usePageTitle';
import type { Member } from '../interfaces/member.interface';

const MemberProfilePage = (): JSX.Element => {
  usePageTitle('Member Profile | Gym OS');

  const { id = '' } = useParams();
  const [member, setMember] = useState<Member | null>(null);

  useEffect(() => {
    if (id) {
      void getMemberById(id).then((response) => setMember(response.data));
    }
  }, [id]);

  return (
    <div>
      <DashboardHeader title={member?.name || 'Member Profile'} description="Review membership details, contact information, and renewal dates." />
      <SectionCard title="Profile Overview">
        <div className="grid gap-4 md:grid-cols-2">
          <p><span className="text-slate-400">Email:</span> {member?.email}</p>
          <p><span className="text-slate-400">Phone:</span> {member?.phone}</p>
          <p><span className="text-slate-400">Status:</span> {member?.status}</p>
          <p><span className="text-slate-400">Join Date:</span> {member?.joinDate ? new Date(member.joinDate).toLocaleDateString() : '-'}</p>
          <p><span className="text-slate-400">Expiry Date:</span> {member?.expiryDate ? new Date(member.expiryDate).toLocaleDateString() : '-'}</p>
        </div>
        {member?._id ? <Link to={`/members/${member._id}/edit`} className="mt-6 inline-flex rounded-2xl bg-primary px-5 py-3 font-semibold text-slate-950">Edit Member</Link> : null}
      </SectionCard>
    </div>
  );
};

export default MemberProfilePage;
