import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import DashboardHeader from '../components/dashboard/DashboardHeader';
import SectionCard from '../components/shared/SectionCard';
import { getTrainerById } from '../features/trainers/trainerApi';
import usePageTitle from '../hooks/usePageTitle';
import type { Trainer } from '../interfaces/trainer.interface';
import { formatCurrency } from '../utils/formatCurrency';

const TrainerProfilePage = (): JSX.Element => {
  usePageTitle('Trainer Profile | Gym OS');

  const { id = '' } = useParams();
  const [trainer, setTrainer] = useState<Trainer | null>(null);

  useEffect(() => {
    if (id) {
      void getTrainerById(id).then((response) => setTrainer(response.data));
    }
  }, [id]);

  return (
    <div>
      <DashboardHeader title={trainer?.name || 'Trainer Profile'} description="View trainer specialization, experience, compensation, and contact details." />
      <SectionCard title="Trainer Snapshot">
        <div className="grid gap-4 md:grid-cols-2">
          <p><span className="text-slate-400">Email:</span> {trainer?.email}</p>
          <p><span className="text-slate-400">Phone:</span> {trainer?.phone}</p>
          <p><span className="text-slate-400">Specialization:</span> {trainer?.specialization}</p>
          <p><span className="text-slate-400">Experience:</span> {trainer?.experience} years</p>
          <p><span className="text-slate-400">Salary:</span> {formatCurrency(trainer?.salary || 0)}</p>
        </div>
      </SectionCard>
    </div>
  );
};

export default TrainerProfilePage;
