import { faChartLine, faDollarSign, faUserCheck, faUsers } from '@fortawesome/free-solid-svg-icons';
import { Line } from 'react-chartjs-2';
import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';
import { useEffect, useState } from 'react';

import StatCard from '../components/common/StatCard';
import DashboardHeader from '../components/dashboard/DashboardHeader';
import DataTable from '../components/shared/DataTable';
import EmptyState from '../components/shared/EmptyState';
import SectionCard from '../components/shared/SectionCard';
import { getDashboardSummary } from '../features/dashboard/dashboardApi';
import usePageTitle from '../hooks/usePageTitle';
import type { DashboardRecentMember, DashboardSummary } from '../interfaces/dashboard.interface';
import { formatCurrency } from '../utils/formatCurrency';

ChartJS.register(CategoryScale, Filler, Legend, LinearScale, LineElement, PointElement, Tooltip);

const DashboardPage = (): JSX.Element => {
  usePageTitle('Dashboard | Gym OS');

  const [summary, setSummary] = useState<DashboardSummary | null>(null);

  useEffect(() => {
    void getDashboardSummary().then((response) => setSummary(response.data));
  }, []);

  const recentMembersColumns = [
    {
      key: 'member',
      label: 'Member',
      render: (member: DashboardRecentMember) => (
        <div>
          <p className="font-semibold text-white">{member.name}</p>
          <p className="text-xs text-slate-400">{member.email}</p>
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (member: DashboardRecentMember) => (
        <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          {member.status}
        </span>
      ),
    },
    {
      key: 'joined',
      label: 'Joined',
      render: (member: DashboardRecentMember) => new Date(member.joinDate).toLocaleDateString(),
    },
  ];

  return (
    <div>
      <DashboardHeader
        title="Admin Dashboard"
        description="Monitor member growth, active memberships, trainer operations, and monthly revenue from a modern fitness control center."
      />
      <section className="grid gap-4 md:grid-cols-2 2xl:grid-cols-4">
        <StatCard label="Total Members" value={String(summary?.totalMembers || 0)} helper="All registered gym members" icon={faUsers} />
        <StatCard label="Active Memberships" value={String(summary?.activeMemberships || 0)} helper="Currently billable memberships" icon={faUserCheck} />
        <StatCard label="Trainers" value={String(summary?.totalTrainers || 0)} helper="Coaches on the roster" icon={faChartLine} />
        <StatCard label="Monthly Revenue" value={formatCurrency(summary?.monthlyRevenue || 0)} helper="Revenue booked this month" icon={faDollarSign} />
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.3fr,1fr]">
        <SectionCard title="Revenue Trend">
          <div className="h-80">
            <Line
              data={{
                labels: summary?.revenueSeries.map((point) => point.label) || [],
                datasets: [{ backgroundColor: 'rgba(34, 197, 94, 0.12)', borderColor: '#22C55E', data: summary?.revenueSeries.map((point) => point.revenue) || [], fill: true, label: 'Revenue', tension: 0.4 }],
              }}
              options={{ maintainAspectRatio: false }}
            />
          </div>
        </SectionCard>
        <SectionCard title="Membership Growth">
          <div className="h-80">
            <Line
              data={{
                labels: summary?.membershipGrowthSeries.map((point) => point.label) || [],
                datasets: [{ backgroundColor: 'rgba(6, 182, 212, 0.12)', borderColor: '#06B6D4', data: summary?.membershipGrowthSeries.map((point) => point.members) || [], fill: true, label: 'New Members', tension: 0.4 }],
              }}
              options={{ maintainAspectRatio: false }}
            />
          </div>
        </SectionCard>
      </section>

      <section className="mt-6">
        <SectionCard title="Recent Members">
          {summary?.recentMembers.length ? <DataTable columns={recentMembersColumns} rows={summary.recentMembers} /> : <EmptyState description="New member signups will appear here once records are created." />}
        </SectionCard>
      </section>
    </div>
  );
};

export default DashboardPage;
