import { Bar, Line } from 'react-chartjs-2';
import { BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, LineElement, PointElement, Tooltip } from 'chart.js';
import { useEffect, useState } from 'react';

import DashboardHeader from '../components/dashboard/DashboardHeader';
import SectionCard from '../components/shared/SectionCard';
import { getReportsOverview } from '../features/reports/reportApi';
import usePageTitle from '../hooks/usePageTitle';
import type { ReportsOverview } from '../interfaces/dashboard.interface';

ChartJS.register(BarElement, CategoryScale, Legend, LinearScale, LineElement, PointElement, Tooltip);

const ReportsPage = (): JSX.Element => {
  usePageTitle('Reports | Gym OS');

  const [reports, setReports] = useState<ReportsOverview | null>(null);

  useEffect(() => {
    void getReportsOverview().then((response) => setReports(response.data));
  }, []);

  return (
    <div>
      <DashboardHeader title="Reports & Analytics" description="Use MongoDB-backed analytics to monitor revenue, growth, and attendance patterns." />
      <div className="grid gap-6 xl:grid-cols-2">
        <SectionCard title="Monthly Revenue">
          <div className="h-80">
            <Bar data={{ labels: reports?.monthlyRevenue.map((item) => item.label) || [], datasets: [{ backgroundColor: '#22C55E', data: reports?.monthlyRevenue.map((item) => item.revenue) || [], label: 'Revenue' }] }} options={{ maintainAspectRatio: false }} />
          </div>
        </SectionCard>
        <SectionCard title="Membership Growth">
          <div className="h-80">
            <Line data={{ labels: reports?.membershipGrowth.map((item) => item.label) || [], datasets: [{ borderColor: '#06B6D4', data: reports?.membershipGrowth.map((item) => item.members) || [], label: 'Members' }] }} options={{ maintainAspectRatio: false }} />
          </div>
        </SectionCard>
      </div>
      <div className="mt-6">
        <SectionCard title="Attendance Analytics">
          <div className="h-80">
            <Bar data={{ labels: reports?.attendanceAnalytics.map((item) => item.label) || [], datasets: [{ backgroundColor: '#06B6D4', data: reports?.attendanceAnalytics.map((item) => item.attendanceCount) || [], label: 'Attendance Count' }] }} options={{ maintainAspectRatio: false }} />
          </div>
        </SectionCard>
      </div>
    </div>
  );
};

export default ReportsPage;
