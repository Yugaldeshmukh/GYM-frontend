import { useEffect, useState } from 'react';

import DashboardHeader from '../components/dashboard/DashboardHeader';
import DataTable from '../components/shared/DataTable';
import SectionCard from '../components/shared/SectionCard';
import { getPayments } from '../features/payments/paymentApi';
import usePageTitle from '../hooks/usePageTitle';
import type { Payment } from '../interfaces/payment.interface';
import { formatCurrency } from '../utils/formatCurrency';

const PaymentHistoryPage = (): JSX.Element => {
  usePageTitle('Payment History | Gym OS');

  const [payments, setPayments] = useState<Payment[]>([]);

  useEffect(() => {
    void getPayments().then((response) => setPayments(response.data));
  }, []);

  return (
    <div>
      <DashboardHeader title="Payment History" description="Review all recorded transactions, payment methods, and timestamps." />
      <SectionCard title="Billing Ledger">
        <DataTable
          rows={payments}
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
  );
};

export default PaymentHistoryPage;
