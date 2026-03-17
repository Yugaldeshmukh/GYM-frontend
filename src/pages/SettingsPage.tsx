import DashboardHeader from '../components/dashboard/DashboardHeader';
import SectionCard from '../components/shared/SectionCard';
import usePageTitle from '../hooks/usePageTitle';

const SettingsPage = (): JSX.Element => {
  usePageTitle('Settings | Gym OS');

  return (
    <div>
      <DashboardHeader title="Settings" description="This space is ready for tenant preferences, branding, notifications, and access controls." />
      <SectionCard title="Workspace Settings">
        <p className="text-slate-300">
          Configure SaaS preferences such as branding, notification rules, and operational defaults here.
        </p>
      </SectionCard>
    </div>
  );
};

export default SettingsPage;
