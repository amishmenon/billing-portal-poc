import { Link } from 'react-router-dom';

import { INVOICES } from 'src/api/mock/portalFixture';
import { money, parseMoney } from 'src/app/portal/money';
import { usePortalSession } from 'src/app/portal/PortalSession';
import StatusBadge from 'src/components/StatusBadge';
import { t } from 'src/locales';

const SelectedInvoices = () => {
  const session = usePortalSession();
  const rows = Object.keys(session.selection)
    .map((id) => INVOICES.find((invoice) => invoice.id === id))
    .filter((invoice): invoice is NonNullable<typeof invoice> => !!invoice);
  const groups = [...new Set(rows.map((row) => row.job))];

  if (!rows.length) return <p className="rounded-md border border-[#cccccc] bg-white p-4 text-sm">{t('portal.noInvoicesSelected')}</p>;

  return (
    <section className="rounded-md border border-[#cccccc] bg-white">
      <div className="flex items-center px-4 py-3">
        <h2 className="text-base font-bold">{t('portal.selectedInvoices')}</h2>
        <Link to="/invoices" className="ml-auto text-sm text-[#007fab]">{t('portal.editSelection')}</Link>
      </div>
      {groups.map((job) => {
        const list = rows.filter((row) => row.job === job);
        const total = list.reduce((sum, row) => sum + parseMoney(session.selection[row.id]), 0);
        return (
          <div key={job}>
            <p className="bg-[#f2f5f7] px-4 py-2 text-sm font-bold">{job} · {money(total)}</p>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs">
                  {[t('portal.invoice'), t('portal.dueDate'), t('portal.openBalance'), t('portal.netBalance'), t('portal.status')].map((label) => (
                    <th key={label} className="px-4 py-2">{label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {list.map((row) => (
                  <tr key={row.id}>
                    <td className="px-4 py-2">{row.id}</td>
                    <td className="px-4 py-2">{row.due}</td>
                    <td className="px-4 py-2">{money(row.balance)}</td>
                    <td className="px-4 py-2">{money(parseMoney(session.selection[row.id]))}</td>
                    <td className="px-4 py-2"><StatusBadge status={session.disputed[row.id] ? 'Disputed' : row.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
      <p className="px-4 py-3 text-sm font-bold">{t('portal.totalSelected')} {money(Object.values(session.selection).reduce((sum, value) => sum + parseMoney(value), 0))}</p>
    </section>
  );
};

export default SelectedInvoices;
