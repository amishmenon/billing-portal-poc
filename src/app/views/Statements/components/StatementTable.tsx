import { Link } from 'react-router-dom';

import { STATEMENTS } from 'src/api/mock/portalFixture';
import { mailAbout, money } from 'src/app/portal/money';
import { t } from 'src/locales';

type StatementRow = (typeof STATEMENTS)[number];

const StatementTable = ({ rows }: { rows: StatementRow[] }) => (
  <div className="mt-4 overflow-hidden rounded-md border border-[#cccccc] bg-white">
    <table className="w-full border-collapse text-sm">
      <thead>
        <tr className="text-left text-xs">
          {[t('portal.period'), t('portal.balance'), t('portal.charges'), t('portal.delivered'), t('portal.documents')].map((label) => (
            <th key={label} className="border-b border-[#cccccc] px-4 py-3">{label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            <td className="border-b border-[#cccccc] px-4 py-3">
              <Link to={`/statements/${row.id}`} className="font-bold text-[#007fab]">{row.period}</Link>
              <span className="block text-xs text-[#767676]">{row.range}</span>
            </td>
            <td className="border-b border-[#cccccc] px-4 py-3">{money(row.balance)}</td>
            <td className="border-b border-[#cccccc] px-4 py-3" style={{ color: row.charges ? '#bc5b15' : '#767676' }}>{row.charges ? money(row.charges) : '—'}</td>
            <td className="border-b border-[#cccccc] px-4 py-3 text-[#525252]">{row.delivered}</td>
            <td className="border-b border-[#cccccc] px-4 py-3">
              <button type="button" className="mr-2 text-xs text-[#007fab]" onClick={() => window.print()}>{t('portal.print')}</button>
              <button type="button" className="text-xs text-[#007fab]" onClick={() => mailAbout(row.period)}>{t('portal.email')}</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default StatementTable;
