import { Link } from 'react-router-dom';

import { downloadCsv } from 'src/app/portal/money';
import { t } from 'src/locales';

type InvoiceToolbarProps = {
  archive: boolean;
  onToggleArchive: () => void;
  total: string;
  grouped: boolean;
  onToggleGroup: () => void;
  rows: string[][];
};

const InvoiceToolbar = ({ archive, onToggleArchive, total, grouped, onToggleGroup, rows }: InvoiceToolbarProps) => (
  <>
    <div className="mt-4 flex flex-wrap items-center gap-4 rounded-md border border-[#b8dfec] bg-[#eff8fb] px-4 py-3">
      <p className="min-w-[200px] flex-1 text-sm">{t('portal.historyRetained')}</p>
      <button type="button" className="text-sm font-bold text-[#007fab]" onClick={onToggleArchive}>
        {archive ? t('portal.hideArchive') : t('portal.searchArchive')}
      </button>
    </div>
    <div className="mt-4 flex flex-wrap items-center gap-3 rounded-md border border-[#b8dfec] bg-[#eff8fb] px-4 py-3">
      <p className="text-sm font-bold">{t('portal.creditsBannerAmount')}</p>
      <p className="text-sm">{t('portal.creditsBannerBody')}</p>
      <Link to="/credits" className="ml-auto text-sm font-bold text-[#007fab]">
        {t('portal.viewCredits')}
      </Link>
    </div>
    <div className="mt-4 flex flex-wrap items-center gap-3">
      <p className="text-sm">
        {t('portal.totalOpenBalance')} <strong>{total}</strong>
      </p>
      <button
        type="button"
        className={`h-8 rounded-md border px-3 text-xs ${grouped ? 'border-[#007fab] bg-[#e5eaee] text-[#003057]' : 'border-[#cccccc] bg-white'}`}
        onClick={onToggleGroup}
      >
        {t('portal.groupByJob')}
      </button>
      <button
        type="button"
        className="ml-auto h-8 rounded-md border border-[#cccccc] bg-white px-3 text-xs"
        onClick={() => downloadCsv('invoices.csv', rows)}
      >
        {t('portal.exportLabel')}
      </button>
    </div>
  </>
);

export default InvoiceToolbar;
