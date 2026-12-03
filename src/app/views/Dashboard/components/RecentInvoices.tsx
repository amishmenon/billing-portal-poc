import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import { INVOICES } from 'src/api/mock/portalFixture';
import { money } from 'src/app/portal/money';
import StatusBadge from 'src/components/StatusBadge';
import { t } from 'src/locales';

type SortKey = 'id' | 'status' | 'jobLabel' | 'due' | 'amount' | 'balance';

const RecentInvoices = () => {
  const [sort, setSort] = useState<{ key: SortKey; dir: 'asc' | 'desc' } | null>(null);
  const rows = useMemo(() => {
    const list = INVOICES.slice(0, 6);
    if (!sort) return list;
    const sorted = [...list].sort((a, b) => (a[sort.key] > b[sort.key] ? 1 : a[sort.key] < b[sort.key] ? -1 : 0));
    return sort.dir === 'desc' ? sorted.reverse() : sorted;
  }, [sort]);

  const toggle = (key: SortKey) =>
    setSort((current) =>
      current?.key === key ? { key, dir: current.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' }
    );

  const header = (key: SortKey, label: string, align = 'left') => (
    <th className={`border-b border-[#cccccc] bg-white px-3 py-4 text-xs font-bold ${align === 'right' ? 'text-right' : 'text-left'}`}>
      <button type="button" className={`inline-flex w-full items-center gap-1.5 text-xs font-bold ${align === 'right' ? 'justify-end' : ''}`} onClick={() => toggle(key)}>
        {label}
      </button>
    </th>
  );

  return (
    <section className="mt-4 overflow-hidden rounded-2xl border border-[#cccccc] bg-white">
      <div className="flex items-center px-8 py-4">
        <h2 className="text-base font-bold">{t('portal.recentInvoices')}</h2>
        <Link to="/invoices" className="ml-auto text-sm font-bold text-[#007fab]">
          {t('portal.viewAll')}
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              {header('id', t('portal.invoice'))}
              {header('status', t('portal.status'))}
              {header('jobLabel', t('portal.jobNumber'))}
              {header('due', t('portal.dueDate'))}
              {header('amount', t('portal.invoiceAmount'), 'right')}
              {header('balance', t('portal.openBalance'), 'right')}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={row.id} className={index % 2 ? 'bg-[#fafafa]' : ''}>
                <td className="border-b border-[#cccccc] px-8 py-4">
                  <Link to={`/invoices/${row.id}`} className="text-[#007fab]">
                    {row.id}
                  </Link>
                </td>
                <td className="border-b border-[#cccccc] px-3 py-4">
                  <StatusBadge status={row.status} />
                </td>
                <td className="border-b border-[#cccccc] px-3 py-4 text-[#525252]">{row.jobLabel}</td>
                <td className="border-b border-[#cccccc] px-3 py-4 text-[#525252]">{row.due}</td>
                <td className="border-b border-[#cccccc] px-3 py-4 text-right text-[#525252]">{money(row.amount)}</td>
                <td className="border-b border-[#cccccc] px-8 py-4 text-right text-[#525252]">{money(row.balance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default RecentInvoices;
