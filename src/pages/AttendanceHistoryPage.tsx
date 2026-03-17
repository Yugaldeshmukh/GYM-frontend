import { useEffect, useState } from 'react';

import DashboardHeader from '../components/dashboard/DashboardHeader';
import DataTable from '../components/shared/DataTable';
import SectionCard from '../components/shared/SectionCard';
import { getAttendance } from '../features/attendance/attendanceApi';
import usePageTitle from '../hooks/usePageTitle';
import type { Attendance } from '../interfaces/attendance.interface';

const AttendanceHistoryPage = (): JSX.Element => {
  usePageTitle('Attendance History | Gym OS');

  const [attendance, setAttendance] = useState<Attendance[]>([]);

  useEffect(() => {
    void getAttendance().then((response) => setAttendance(response.data));
  }, []);

  return (
    <div>
      <DashboardHeader title="Attendance History" description="Browse attendance records across members and dates." />
      <SectionCard title="Attendance Log">
        <DataTable
          rows={attendance}
          columns={[
            { key: 'member', label: 'Member', render: (row) => typeof row.memberId === 'string' ? row.memberId : row.memberId.name },
            { key: 'date', label: 'Date', render: (row) => new Date(row.date).toLocaleDateString() },
            { key: 'checkin', label: 'Check In', render: (row) => row.checkInTime ? new Date(row.checkInTime).toLocaleTimeString() : '-' },
            { key: 'checkout', label: 'Check Out', render: (row) => row.checkOutTime ? new Date(row.checkOutTime).toLocaleTimeString() : '-' },
          ]}
        />
      </SectionCard>
    </div>
  );
};

export default AttendanceHistoryPage;
