import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

import DashboardHeader from '../components/dashboard/DashboardHeader';
import DataTable from '../components/shared/DataTable';
import EmptyState from '../components/shared/EmptyState';
import SectionCard from '../components/shared/SectionCard';
import { deleteTrainer, getTrainers } from '../features/trainers/trainerApi';
import usePageTitle from '../hooks/usePageTitle';
import type { Trainer } from '../interfaces/trainer.interface';
import { formatCurrency } from '../utils/formatCurrency';

const TrainerListPage = (): JSX.Element => {
  usePageTitle('Trainers | Gym OS');

  const [trainers, setTrainers] = useState<Trainer[]>([]);

  const loadTrainers = async (): Promise<void> => {
    const response = await getTrainers();
    setTrainers(response.data);
  };

  useEffect(() => {
    void loadTrainers();
  }, []);

  return (
    <div>
      <DashboardHeader title="Trainers Module" description="Manage coach profiles, experience levels, specializations, and salary planning." />
      <div className="mb-6">
        <Link to="/trainers/new" className="inline-flex rounded-2xl bg-primary px-5 py-3 font-semibold text-slate-950">Add Trainer</Link>
      </div>
      <SectionCard title="Trainer Directory">
        {trainers.length ? (
          <DataTable
            rows={trainers}
            columns={[
              { key: 'name', label: 'Trainer', render: (trainer) => <div><p className="font-semibold text-white">{trainer.name}</p><p className="text-xs text-slate-400">{trainer.email}</p></div> },
              { key: 'specialization', label: 'Specialization', render: (trainer) => trainer.specialization },
              { key: 'experience', label: 'Experience', render: (trainer) => `${trainer.experience} years` },
              { key: 'salary', label: 'Salary', render: (trainer) => formatCurrency(trainer.salary) },
              {
                key: 'actions',
                label: 'Actions',
                render: (trainer) => (
                  <div className="flex gap-3">
                    <Link to={`/trainers/${trainer._id}`} className="text-accent">View</Link>
                    <button type="button" className="text-rose-400" onClick={() => { if (trainer._id) { void deleteTrainer(trainer._id).then(loadTrainers); } }}>Delete</button>
                  </div>
                ),
              },
            ]}
          />
        ) : (
          <EmptyState description="Add your first trainer to start building the coaching roster." />
        )}
      </SectionCard>
    </div>
  );
};

export default TrainerListPage;
