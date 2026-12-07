import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { CREDITS } from 'src/api/mock/portalFixture';
import { money } from 'src/app/portal/money';
import { usePortalSession } from 'src/app/portal/PortalSession';
import { t } from 'src/locales';

const CreditSummary = () => (
  <div className="grid gap-4 md:grid-cols-3">
    {[
      [t('portal.creditMemos'), '$1,250.00', t('portal.memosAvailable'), 'bg-[#007fab]'],
      [t('portal.unappliedCash'), '$840.00', t('portal.unappliedSource'), 'bg-[#003057]'],
      [t('portal.appliedThisYear'), '$4,120.00', t('portal.creditsAppliedCount'), 'bg-[#006d37]']
    ].map(([label, value, sub, tile]) => (
      <section key={label} className="rounded-md border border-[#cccccc] bg-white p-4">
        <div className="flex items-center gap-2">
          <span className={`h-8 w-8 rounded-lg ${tile}`} />
          <h2 className="text-sm font-bold text-[#767676]">{label}</h2>
        </div>
        <p className="mt-3 text-[28px] font-bold tracking-tight">{value}</p>
        <p className="text-sm text-[#767676]">{sub}</p>
      </section>
    ))}
  </div>
);

const CreditTable = () => {
  const navigate = useNavigate();
  const session = usePortalSession();
  const [selected, setSelected] = useState<Record<string, boolean>>({});
  const [refund, setRefund] = useState(false);
  const [posted, setPosted] = useState(false);
  const all = CREDITS.every((credit) => selected[credit.ref]);

  return (
    <section className="mt-4 overflow-hidden rounded-md border border-[#cccccc] bg-white">
      <div className="flex items-center gap-3 border-b border-[#e3e3e3] px-4 py-3">
        <h2 className="text-base font-bold">{t('portal.creditMemosTitle')}</h2>
        <button type="button" className="ml-auto h-8 rounded-md border border-[#cccccc] px-3 text-xs" onClick={() => setRefund(true)}>
          {t('portal.requestRefund')}
        </button>
      </div>
      {refund && <p className="px-4 pt-3 text-sm text-[#006d37]">{t('portal.refundRequested')}</p>}
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="text-left text-xs">
            <th className="border-b border-[#cccccc] px-4 py-3">
              <input type="checkbox" aria-label={t('portal.selectAllCredits')} checked={all} onChange={() => setSelected(all ? {} : Object.fromEntries(CREDITS.map((credit) => [credit.ref, true])))} />
            </th>
            {[t('portal.creditNumber'), t('portal.type'), t('portal.invoice'), t('portal.date'), t('portal.source'), t('portal.amount')].map((label) => (
              <th key={label} className="border-b border-[#cccccc] px-3 py-3">{label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {CREDITS.map((credit) => (
            <tr key={credit.ref}>
              <td className="border-b border-[#cccccc] px-4 py-3">
                <input type="checkbox" aria-label={t('portal.selectCredit', { ref: credit.ref })} checked={!!selected[credit.ref]} onChange={() => setSelected((current) => ({ ...current, [credit.ref]: !current[credit.ref] }))} />
              </td>
              <td className="border-b border-[#cccccc] px-3 py-3 text-[#007fab]">{credit.ref}</td>
              <td className="border-b border-[#cccccc] px-3 py-3">{credit.type}</td>
              <td className="border-b border-[#cccccc] px-3 py-3">
                {credit.invoiceId ? <Link to={`/invoices/${credit.invoiceId}`} className="text-[#007fab]">{credit.invoiceId}</Link> : '—'}
                {credit.po && <span className="block text-xs text-[#767676]">{credit.po}</span>}
              </td>
              <td className="border-b border-[#cccccc] px-3 py-3">{credit.date}</td>
              <td className="border-b border-[#cccccc] px-3 py-3">{credit.source}</td>
              <td className="border-b border-[#cccccc] px-3 py-3 text-right font-bold text-[#006d37]">{money(credit.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex flex-wrap items-center gap-3 bg-[#f2f5f7] px-4 py-3">
        <p className="text-xs text-[#525252]">{t('portal.applyWithoutPayment')}</p>
        <button
          type="button"
          disabled={!Object.values(selected).some(Boolean)}
          className="ml-auto h-10 rounded-md bg-[#007fab] px-4 text-sm text-white disabled:cursor-not-allowed disabled:bg-[#cccccc]"
          onClick={() => {
            const refs = Object.entries(selected).filter(([, on]) => on).map(([ref]) => ref);
            session.setPayCredits(refs);
            setPosted(true);
            navigate('/payment/review');
          }}
        >
          {t('portal.applyToInvoices')}
        </button>
      </div>
      {posted && <p className="px-4 py-2 text-sm text-[#006d37]">{t('portal.creditsPosted')}</p>}
    </section>
  );
};

export { CreditTable };
export default CreditSummary;
