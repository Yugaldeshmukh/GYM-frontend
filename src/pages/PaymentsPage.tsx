import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import DashboardHeader from '../components/dashboard/DashboardHeader';
import DataTable from '../components/shared/DataTable';
import SectionCard from '../components/shared/SectionCard';
import { getMembers } from '../features/members/memberApi';
import { createPayment, getPayments } from '../features/payments/paymentApi';
import usePageTitle from '../hooks/usePageTitle';
import type { Member } from '../interfaces/member.interface';
import type { Payment, PaymentMethod } from '../interfaces/payment.interface';
import { formatCurrency } from '../utils/formatCurrency';

const PaymentsPage = (): JSX.Element => {
  usePageTitle('Payments | Gym OS');

  const [members, setMembers] = useState<Member[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [formState, setFormState] = useState<Payment>({ amount: 0, memberId: '', paymentDate: new Date().toISOString().slice(0, 10), paymentMethod: 'cash', transactionId: '' });

  const loadPayments = async (): Promise<void> => {
    const response = await getPayments();
    setPayments(response.data);
  };

  useEffect(() => {
    void getMembers().then((response) => setMembers(response.data));
    void loadPayments();
  }, []);

  return (
    <div>
      <DashboardHeader title="Payments Module" description="Capture member payments and monitor the latest billing activity." />
      <SectionCard title="Record Payment">
        <form className="grid gap-4 md:grid-cols-2 xl:grid-cols-5" onSubmit={(event) => { event.preventDefault(); void createPayment(formState).then(loadPayments); }}>
          <select value={String(formState.memberId)} onChange={(event) => setFormState((current) => ({ ...current, memberId: event.target.value }))} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none">
            <option value="">Select Member</option>
            {members.map((member) => (
              <option key={member._id} value={member._id}>
                {member.name}
              </option>
            ))}
          </select>
          <input type="number" min="0" value={formState.amount} onChange={(event) => setFormState((current) => ({ ...current, amount: Number(event.target.value) }))} placeholder="Amount" className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
          <select value={formState.paymentMethod} onChange={(event) => setFormState((current) => ({ ...current, paymentMethod: event.target.value as PaymentMethod }))} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none">
            <option value="cash">Cash</option>
            <option value="card">Card</option>
            <option value="upi">UPI</option>
            <option value="bank_transfer">Bank Transfer</option>
          </select>
          <input type="date" value={formState.paymentDate} onChange={(event) => setFormState((current) => ({ ...current, paymentDate: event.target.value }))} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
          <input value={formState.transactionId} onChange={(event) => setFormState((current) => ({ ...current, transactionId: event.target.value }))} placeholder="Transaction ID" className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none" />
          <button type="submit" className="w-fit rounded-2xl bg-primary px-5 py-3 font-semibold text-slate-950">Save Payment</button>
        </form>
        <Link to="/payments/history" className="mt-4 inline-flex text-sm text-accent">View payment history</Link>
      </SectionCard>
      <div className="mt-6">
        <SectionCard title="Recent Payments">
          <DataTable
            rows={payments.slice(0, 10)}
            columns={[
              { key: 'member', label: 'Member', render: (payment) => typeof payment.memberId === 'string' ? payment.memberId : payment.memberId.name },
              { key: 'amount', label: 'Amount', render: (payment) => formatCurrency(payment.amount) },
              { key: 'method', label: 'Method', render: (payment) => payment.paymentMethod },
              { key: 'date', label: 'Date', render: (payment) => new Date(payment.paymentDate).toLocaleDateString() },
              { key: 'txn', label: 'Transaction', render: (payment) => payment.transactionId || '-' },
            ]}
          />
        </SectionCard>
      </div>
    </div>
  );
};

export default PaymentsPage;
