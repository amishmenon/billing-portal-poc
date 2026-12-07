import { useState } from 'react';

import { STATEMENTS } from 'src/api/mock/portalFixture';
import { downloadCsv } from 'src/app/portal/money';
import { t } from 'src/locales';

type StatementRow = (typeof STATEMENTS)[number];

type StatementFiltersProps = {
  range: '12' | '24';
  branch: string;
  rows: StatementRow[];
  onRange: (value: '12' | '24') => void;
  onBranch: (value: string) => void;
};

const statementCsv = (name: string, rows: StatementRow[]) =>
  downloadCsv(`${name}.csv`, [['Period', 'Balance'], ...rows.map((row) => [row.period, String(row.balance)])]);

const StatementFilters = ({ range, branch, rows, onRange, onBranch }: StatementFiltersProps) => (
  <div className="flex flex-wrap items-end gap-4">
    <label className="text-xs">
      {t('portal.monthlyStatements')}
      <select className="mt-1 block h-9 rounded-md border border-[#cccccc] px-3 text-sm" value={range} onChange={(event) => onRange(event.target.value as '12' | '24')}>
        <option value="12">{t('portal.last12')}</option>
        <option value="24">{t('portal.last24')}</option>
      </select>
    </label>
    <label className="text-xs">
      {t('portal.branchLocation')}
      <select className="mt-1 block h-9 rounded-md border border-[#cccccc] px-3 text-sm" value={branch} onChange={(event) => onBranch(event.target.value)}>
        <option value="all">{t('portal.allBranches')}</option>
        <option value="hockley">{t('portal.hockley')}</option>
        <option value="dallas">{t('portal.dallas')}</option>
      </select>
    </label>
    <button
      type="button"
      className="h-9 rounded-md border border-[#cccccc] bg-white px-3 text-xs"
      onClick={() => statementCsv('statements', rows)}
    >
      {t('portal.exportStatements')}
    </button>
  </div>
);

const StatementExportMenu = ({ rows }: { rows: StatementRow[] }) => {
  const [open, setOpen] = useState(false);
  const pick = (name: string) => {
    statementCsv(name, rows);
    setOpen(false);
  };
  return (
    <div className="relative">
      <button type="button" className="h-9 rounded-md border border-[#cccccc] bg-white px-3 text-xs" onClick={() => setOpen((value) => !value)}>
        {t('portal.exportLabel')}
      </button>
      {open && (
        <div className="absolute right-0 z-10 mt-1 w-48 rounded-md border border-[#cccccc] bg-white shadow">
          <button type="button" className="block w-full px-3 py-2 text-left text-sm" onClick={() => pick('statements-excel')}>{t('portal.exportExcel')}</button>
          <button type="button" className="block w-full px-3 py-2 text-left text-sm" onClick={() => pick('statements-quickbooks')}>{t('portal.exportQuickBooks')}</button>
          <button type="button" className="block w-full px-3 py-2 text-left text-sm" onClick={() => pick('statements')}>{t('portal.downloadPdfAction')}</button>
        </div>
      )}
    </div>
  );
};

export { StatementExportMenu };
export default StatementFilters;
