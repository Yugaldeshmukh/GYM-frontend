import { Outlet } from 'react-router-dom';

import SidebarNav from '../components/layout/SidebarNav';
import TopNavbar from '../components/layout/TopNavbar';

const DashboardLayout = (): JSX.Element => (
  <div className="min-h-screen bg-appbg text-slate-100">
    <div className="mx-auto flex min-h-screen max-w-[1800px]">
      <SidebarNav />
      <main className="flex-1 px-4 py-6 md:px-6 xl:px-10">
        <TopNavbar />
        <Outlet />
      </main>
    </div>
  </div>
);

export default DashboardLayout;
