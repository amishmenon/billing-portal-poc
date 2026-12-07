import { Link, useParams } from 'react-router-dom';

import { STATEMENTS } from 'src/api/mock/portalFixture';
import { downloadCsv, mailAbout, money } from 'src/app/portal/money';
import { t } from 'src/locales';

const StatementDetailHeader = () => {
  const { statementId = '' } = useParams();
  const statement = STATEMENTS.find((row) => row.id === statementId) || STATEMENTS[0];
  const share = () => mailAbout(statement.period);
  return (
    <header className="rounded-md border border-[#cccccc] bg-white p-4">
      <Link to="/statements" className="text-sm text-[#007fab]">{t('portal.allStatements')}</Link>
      <div className="mt-3 flex flex-wrap items-start gap-3">
        <div>
          <h2 className="text-2xl font-bold">{t('portal.statementTitle', { period: statement.period })}</h2>
          <p className="mt-1 text-sm text-[#525252]">{t('portal.statementMeta', { range: statement.range })}</p>
        </div>
        <div className="ml-auto flex gap-2">
          <button type="button" className="h-8 rounded-md border border-[#cccccc] px-3 text-xs" onClick={() => downloadCsv(`${statement.id}.csv`, [['Statement', statement.period]])}>{t('portal.downloadPdf')}</button>
          <button type="button" className="h-8 rounded-md border border-[#cccccc] px-3 text-xs" onClick={() => window.print()}>{t('portal.print')}</button>
          <button type="button" className="h-8 rounded-md border border-[#cccccc] px-3 text-xs" onClick={share}>{t('portal.email')}</button>
          <button type="button" className="h-8 rounded-md border border-[#cccccc] px-3 text-xs" onClick={() => downloadCsv(`${statement.id}-excel.csv`, [['Balance', String(statement.balance)]])}>{t('portal.exportExcel')}</button>
        </div>
      </div>
      <p className="mt-4 text-sm text-[#525252]">{t('portal.newBalance')}</p>
      <p className="text-3xl font-bold">{money(statement.balance)}</p>
      {statement.id === 'july-2026' && <p className="text-sm text-[#b91c1c]">{t('portal.pastDueLine')}</p>}
    </header>
  );
};

const StatementParties = () => (
  <section className="mt-4 grid gap-4 rounded-md border border-[#cccccc] bg-white p-4 md:grid-cols-3">
    <div>
      <h3 className="font-bold">{t('portal.billToCustomer')}</h3>
      <p>POWER PLUMBING INC</p>
      <p>PO BOX 720300</p>
      <p>HOCKLEY, TX 77447-0300</p>
    </div>
    <div>
      <h3 className="font-bold">{t('portal.homeBranchTitle')}</h3>
      <p>1101 — HOCKLEY, TX</p>
      <p>825 SW 5TH STREET</p>
      <p>HOCKLEY, TX 77447-1196</p>
      <p>(281) 235-9511</p>
    </div>
    <div>
      <h3 className="font-bold">{t('portal.remitToTitle')}</h3>
      <p>REECE PLUMBING</p>
      <p>PO BOX 841183</p>
      <p>DALLAS, TX 75284-1183</p>
      <p className="mt-2 text-sm text-[#525252]">{t('portal.payingReplaces')}</p>
    </div>
  </section>
);

export { StatementParties };
export default StatementDetailHeader;
