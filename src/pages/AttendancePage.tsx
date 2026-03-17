import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import DashboardHeader from '../components/dashboard/DashboardHeader';
import DataTable from '../components/shared/DataTable';
import SectionCard from '../components/shared/SectionCard';
import { checkInMember, checkOutMember, getAttendance } from '../features/attendance/attendanceApi';
import { getMembers } from '../features/members/memberApi';
import usePageTitle from '../hooks/usePageTitle';
import type { Attendance } from '../interfaces/attendance.interface';
import type { Member } from '../interfaces/member.interface';

const AttendancePage = (): JSX.Element => {
  usePageTitle('Attendance | Gym OS');

  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [memberId, setMemberId] = useState('');

  const loadAttendance = async (): Promise<void> => {
    const response = await getAttendance();
    setAttendance(response.data);
  };

  useEffect(() => {
    void loadAttendance();
    void getMembers().then((response) => setMembers(response.data));
  }, []);

  return (
    <div>
      <DashboardHeader title="Attendance Tracking" description="Run member check-ins and check-outs while keeping a live attendance log." />
      <SectionCard title="Quick Attendance Action">
        <div className="grid gap-4 md:grid-cols-[2fr,auto,auto]">
          <select value={memberId} onChange={(event) => setMemberId(event.target.value)} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none">
            <option value="">Select Member</option>
            {members.map((member) => (
              <option key={member._id} value={member._id}>
                {member.name}
              </option>
            ))}
          </select>
          <button type="button" onClick={() => { if (memberId) { void checkInMember(memberId).then(loadAttendance); } }} className="rounded-2xl bg-primary px-5 py-3 font-semibold text-slate-950">Check In</button>
          <button type="button" onClick={() => { if (memberId) { void checkOutMember(memberId).then(loadAttendance); } }} className="rounded-2xl border border-accent/30 bg-accent/10 px-5 py-3 font-semibold text-accent">Check Out</button>
        </div>
        <Link to="/attendance/history" className="mt-4 inline-flex text-sm text-accent">View full attendance history</Link>
      </SectionCard>
      <div className="mt-6">
        <SectionCard title="Today’s Attendance">
          <DataTable
            rows={attendance.slice(0, 10)}
            columns={[
              { key: 'member', label: 'Member', render: (row) => typeof row.memberId === 'string' ? row.memberId : row.memberId.name },
              { key: 'date', label: 'Date', render: (row) => new Date(row.date).toLocaleDateString() },
              { key: 'in', label: 'Check In', render: (row) => row.checkInTime ? new Date(row.checkInTime).toLocaleTimeString() : '-' },
              { key: 'out', label: 'Check Out', render: (row) => row.checkOutTime ? new Date(row.checkOutTime).toLocaleTimeString() : 'Pending' },
            ]}
          />
        </SectionCard>
      </div>
    </div>
  );
};

export default AttendancePage;
