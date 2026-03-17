import { BrowserRouter, Route, Routes } from 'react-router-dom';

import DashboardLayout from '../layouts/DashboardLayout';
import AddMemberPage from '../pages/AddMemberPage';
import AddTrainerPage from '../pages/AddTrainerPage';
import AttendanceHistoryPage from '../pages/AttendanceHistoryPage';
import AttendancePage from '../pages/AttendancePage';
import ClassesPage from '../pages/ClassesPage';
import CreateClassPage from '../pages/CreateClassPage';
import CreatePlanPage from '../pages/CreatePlanPage';
import DashboardPage from '../pages/DashboardPage';
import EditMemberPage from '../pages/EditMemberPage';
import EditPlanPage from '../pages/EditPlanPage';
import MemberProfilePage from '../pages/MemberProfilePage';
import MembersListPage from '../pages/MembersListPage';
import PaymentHistoryPage from '../pages/PaymentHistoryPage';
import PaymentsPage from '../pages/PaymentsPage';
import PlansPage from '../pages/PlansPage';
import ReportsPage from '../pages/ReportsPage';
import SettingsPage from '../pages/SettingsPage';
import TrainerListPage from '../pages/TrainerListPage';
import TrainerProfilePage from '../pages/TrainerProfilePage';

const AppRouter = (): JSX.Element => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<DashboardLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="members" element={<MembersListPage />} />
        <Route path="members/new" element={<AddMemberPage />} />
        <Route path="members/:id" element={<MemberProfilePage />} />
        <Route path="members/:id/edit" element={<EditMemberPage />} />
        <Route path="trainers" element={<TrainerListPage />} />
        <Route path="trainers/new" element={<AddTrainerPage />} />
        <Route path="trainers/:id" element={<TrainerProfilePage />} />
        <Route path="plans" element={<PlansPage />} />
        <Route path="plans/new" element={<CreatePlanPage />} />
        <Route path="plans/:id/edit" element={<EditPlanPage />} />
        <Route path="attendance" element={<AttendancePage />} />
        <Route path="attendance/history" element={<AttendanceHistoryPage />} />
        <Route path="payments" element={<PaymentsPage />} />
        <Route path="payments/history" element={<PaymentHistoryPage />} />
        <Route path="classes" element={<ClassesPage />} />
        <Route path="classes/new" element={<CreateClassPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

export default AppRouter;
