import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import DashboardHeader from '../components/dashboard/DashboardHeader';
import DataTable from '../components/shared/DataTable';
import EmptyState from '../components/shared/EmptyState';
import SectionCard from '../components/shared/SectionCard';
import { deleteClass, getClasses } from '../features/classes/classApi';
import usePageTitle from '../hooks/usePageTitle';
import type { ClassSchedule } from '../interfaces/class.interface';

const ClassesPage = (): JSX.Element => {
  usePageTitle('Classes | Gym OS');

  const [classes, setClasses] = useState<ClassSchedule[]>([]);

  const loadClasses = async (): Promise<void> => {
    const response = await getClasses();
    setClasses(response.data);
  };

  useEffect(() => {
    void loadClasses();
  }, []);

  return (
    <div>
      <DashboardHeader title="Class Scheduling" description="Organize group sessions, trainer assignments, and capacity management." />
      <div className="mb-6">
        <Link to="/classes/new" className="inline-flex rounded-2xl bg-primary px-5 py-3 font-semibold text-slate-950">Create Class</Link>
      </div>
      <SectionCard title="Scheduled Classes">
        {classes.length ? (
          <DataTable
            rows={classes}
            columns={[
              { key: 'class', label: 'Class', render: (item) => item.className },
              { key: 'trainer', label: 'Trainer', render: (item) => typeof item.trainerId === 'string' ? item.trainerId : item.trainerId.name },
              { key: 'start', label: 'Start', render: (item) => new Date(item.startTime).toLocaleString() },
              { key: 'end', label: 'End', render: (item) => new Date(item.endTime).toLocaleString() },
              { key: 'capacity', label: 'Capacity', render: (item) => `${item.members.length}/${item.capacity}` },
              {
                key: 'actions',
                label: 'Actions',
                render: (item) => <button type="button" className="text-rose-400" onClick={() => { if (item._id) { void deleteClass(item._id).then(loadClasses); } }}>Delete</button>,
              },
            ]}
          />
        ) : (
          <EmptyState description="No classes scheduled yet. Create the first session to populate the calendar." />
        )}
      </SectionCard>
    </div>
  );
};

export default ClassesPage;
