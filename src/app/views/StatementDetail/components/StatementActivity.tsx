import { Link, useParams } from 'react-router-dom';

import { STATEMENT_ACTIVITY, STATEMENT_AGING, STATEMENT_GROUPS } from 'src/api/mock/portalFixture';
import { t } from 'src/locales';

const StatementActivity = () => {
  const july = useParams().statementId === 'july-2026';
  if (!july) return null;
  return (
    <section className="mt-4">
      <h3 className="mb-2 text-base font-bold">{t('portal.activity')}</h3>
      <div className="grid gap-2 md:grid-cols-3">
        {STATEMENT_ACTIVITY.map((row) => (
          <div key={row.label} className={`rounded-md border p-3 ${row.emphasize ? 'border-[#e5eaee] bg-[#f2f5f7]' : 'border-[#cccccc] bg-white'}`}>
            <p className="text-sm text-[#525252]">{row.label}</p>
            <p className="text-lg font-bold" style={{ color: row.color }}>{row.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const StatementAging = () => {
  if (useParams().statementId !== 'july-2026') return null;
  return (
    <section className="mt-4 rounded-md border border-[#cccccc] bg-white">
      <h3 className="px-4 pt-4 text-base font-bold">{t('portal.agingAtStatement')}</h3>
      <div className="grid grid-cols-2 md:grid-cols-5">
        {STATEMENT_AGING.map((row) => (
          <Link key={row.label} to={`/invoices?aging=${encodeURIComponent(row.label === 'Future' ? 'Current' : row.label)}`} className="border-r border-[#e3e3e3] p-4 last:border-r-0">
            <span className="block text-sm text-[#525252]">{row.label}</span>
            <span className="text-lg font-bold" style={{ color: row.color }}>{row.value}</span>
            <span className="mt-1 block text-xs text-[#007fab]">{t('portal.filterByBucket')}</span>
          </Link>
        ))}
      </div>
    </section>
  );
};

const StatementGroups = () => {
  if (useParams().statementId !== 'july-2026') return null;
  return (
    <div className="mt-4 space-y-4">
      {STATEMENT_GROUPS.map((group) => (
        <section key={group.shipTo} className="overflow-hidden rounded-md border border-[#cccccc] bg-white">
          <header className="flex justify-between px-4 py-3">
            <div>
              <h3 className="font-bold">{group.shipTo}</h3>
              <p className="text-xs text-[#767676]">{group.address}</p>
            </div>
            <p className="text-sm">
              {t('portal.shipToBalance')} <strong>{group.total}</strong>
            </p>
          </header>
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="text-left text-xs">
                {[t('portal.date'), t('portal.invoice'), t('portal.purchaseOrder'), t('portal.invoiceAmount'), t('portal.paymentsCredits'), t('portal.netDue')].map((label) => (
                  <th key={label} className="border-y border-[#cccccc] px-3 py-2">{label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {group.rows.map((row) => {
                const id = row[1];
                const credit = id.startsWith('CM-');
                return (
                  <tr key={id}>
                    <td className="border-b border-[#cccccc] px-3 py-2">{row[0]}</td>
                    <td className="border-b border-[#cccccc] px-3 py-2">
                      {credit ? <Link to="/credits" className="text-[#007fab]">{id}</Link> : <Link to={`/invoices/${id}`} className="text-[#007fab]">{id}</Link>}
                      {row[6] && <span className="block text-xs text-[#767676]">{row[6]}</span>}
                    </td>
                    <td className="border-b border-[#cccccc] px-3 py-2">{row[2]}</td>
                    <td className="border-b border-[#cccccc] px-3 py-2">{row[3]}</td>
                    <td className="border-b border-[#cccccc] px-3 py-2">{row[4]}</td>
                    <td className="border-b border-[#cccccc] px-3 py-2">{row[5]}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="px-4 py-2 text-right text-sm font-bold">{t('portal.totalDue')} {group.total}</p>
        </section>
      ))}
    </div>
  );
};

export { StatementAging, StatementGroups };
export default StatementActivity;
