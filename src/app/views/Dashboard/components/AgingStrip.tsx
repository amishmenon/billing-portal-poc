import { useNavigate } from 'react-router-dom';

import { agingRows } from 'src/api/mock/portalFixture';
import { downloadCsv } from 'src/app/portal/money';
import { t } from 'src/locales';

const AgingStrip = () => {
  const navigate = useNavigate();
  const rows = agingRows();

  return (
    <section className="mt-4 rounded-2xl border border-[#cccccc] bg-white p-4">
      <div className="flex items-center gap-3 px-0.5 pb-3">
        <h2 className="text-base font-bold">{t('portal.accountAging')}</h2>
        <p className="text-sm text-[#767676]">{t('portal.asOf')}</p>
        <button
          type="button"
          className="ml-auto text-xs text-[#007fab]"
          aria-label={t('portal.downloadAging')}
          onClick={() =>
            downloadCsv(
              'account-aging.csv',
              [['Bucket', 'Amount', 'Invoices'], ...rows.map((row) => [row.label, row.amountLabel, String(row.count)])]
            )
          }
        >
          {t('portal.downloadAging')}
        </button>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {rows.map((row) => (
          <button
            key={row.label}
            type="button"
            onClick={() => navigate(`/invoices?aging=${encodeURIComponent(row.label)}`)}
            className="rounded-lg border border-[#f2f5f7] bg-[#f2f5f7] p-3.5 text-left hover:border-[#007fab]"
          >
            <span className="block text-sm text-[#525252]">{row.label}</span>
            <span className="mt-1 block text-xl font-bold" style={{ color: row.color }}>
              {row.amountLabel}
            </span>
            <span className="mt-1 block text-xs text-[#767676]">
              {row.count} {row.count === 1 ? t('portal.invoiceWord') : t('portal.invoicesWord')}
            </span>
            <span className="mt-2 block h-1 rounded-full" style={{ background: row.color, width: row.percent }} />
          </button>
        ))}
      </div>
    </section>
  );
};

export default AgingStrip;
