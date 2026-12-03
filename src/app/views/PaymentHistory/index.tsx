import { useMemo, useState } from 'react';

import { PAYMENTS } from 'src/api/mock/portalFixture';
import { downloadCsv, parseMoney } from 'src/app/portal/money';
import PaymentFilters from 'src/app/views/PaymentHistory/components/PaymentFilters';
import PaymentTable from 'src/app/views/PaymentHistory/components/PaymentTable';
import ReturnedPaymentBanner from 'src/app/views/PaymentHistory/components/ReturnedPaymentBanner';
import { t } from 'src/locales';

const PaymentHistoryPage = () => {
  const [search, setSearch] = useState('');
  const [amountMin, setAmountMin] = useState('');
  const [amountMax, setAmountMax] = useState('');
  const [method, setMethod] = useState('All methods');
  const [status, setStatus] = useState('All statuses');
  const [open, setOpen] = useState<string | null>(null);
  const rows = useMemo(() => {
    return PAYMENTS.filter((payment) => {
      const query = search.trim().toLowerCase();
      const min = amountMin ? parseMoney(amountMin) : null;
      const max = amountMax ? parseMoney(amountMax) : null;
      if (query && !`${payment.confirmation} ${payment.applied} ${payment.methodDetail}`.toLowerCase().includes(query)) return false;
      if (min !== null && payment.amount < min) return false;
      if (max !== null && payment.amount > max) return false;
      if (method !== 'All methods' && !payment.method.toLowerCase().startsWith(method.toLowerCase())) return false;
      if (status !== 'All statuses' && payment.status !== status) return false;
      return true;
    });
  }, [amountMax, amountMin, method, search, status]);

  return (
    <div>
      <div className="mb-4 grid gap-4 md:grid-cols-2">
        <section className="rounded-md border border-[#cccccc] bg-white p-4">
          <p className="text-sm font-bold text-[#767676]">{t('portal.totalPaidYear')}</p>
          <p className="text-[28px] font-bold">$85,856.50</p>
          <p className="text-sm text-[#767676]">{t('portal.yearRange')}</p>
        </section>
        <section className="rounded-md border border-[#cccccc] bg-white p-4">
          <p className="text-sm font-bold text-[#767676]">{t('portal.paymentsCount')}</p>
          <p className="text-[28px] font-bold">{rows.length}</p>
          <p className="text-sm text-[#767676]">{t('portal.showingPayments', { shown: rows.length })}</p>
        </section>
      </div>
      <PaymentFilters
        search={search}
        amountMin={amountMin}
        amountMax={amountMax}
        method={method}
        status={status}
        onSearch={setSearch}
        onMin={setAmountMin}
        onMax={setAmountMax}
        onMethod={setMethod}
        onStatus={setStatus}
        onReset={() => {
          setSearch('');
          setAmountMin('');
          setAmountMax('');
          setMethod('All methods');
          setStatus('All statuses');
        }}
        onExport={() =>
          downloadCsv('payments.csv', [
            ['Date', 'Confirmation', 'Amount', 'Status'],
            ...rows.map((row) => [row.date, row.confirmation, String(row.amount), row.status])
          ])
        }
      />
      {rows.some((row) => row.status === 'Returned / NSF') && <ReturnedPaymentBanner onReview={() => setStatus('Returned / NSF')} />}
      <PaymentTable rows={rows} open={open} onToggle={(confirmation) => setOpen((current) => (current === confirmation ? null : confirmation))} />
    </div>
  );
};

export default PaymentHistoryPage;
