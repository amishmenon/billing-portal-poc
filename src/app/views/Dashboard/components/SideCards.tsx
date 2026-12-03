import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { t } from 'src/locales';

const SideCards = () => {
  const navigate = useNavigate();
  const [refundRequested, setRefundRequested] = useState(false);

  return (
    <div className="mt-4 flex flex-col gap-4">
        <section className="rounded-md border border-[#cccccc] bg-white p-4">
          <h2 className="text-base font-bold">{t('portal.creditsAvailable')}</h2>
          <p className="mt-2.5 text-2xl font-bold tracking-tight">$1,250.00</p>
          <p className="mt-0.5 text-xs text-[#767676]">{t('portal.creditMemosLine')}</p>
          <div className="mt-3.5 flex gap-2">
            <button type="button" className="h-8 rounded-md bg-[#007fab] px-3 text-xs text-white" onClick={() => navigate('/credits')}>
              {t('portal.applyCredits')}
            </button>
            <button type="button" className="h-8 rounded-md border border-[#cccccc] bg-white px-3 text-xs" onClick={() => setRefundRequested(true)}>
              {t('portal.requestRefund')}
            </button>
          </div>
          {refundRequested && <p className="mt-2 text-xs text-[#006d37]">{t('portal.refundRequested')}</p>}
        </section>
        <section className="rounded-md border border-[#cccccc] bg-white p-4">
          <h2 className="text-base font-bold">{t('portal.autoPay')}</h2>
          <p className="mt-2 text-xs leading-relaxed text-[#525252]">{t('portal.autoPayBody')}</p>
          <button type="button" className="mt-3.5 h-8 rounded-md border border-[#cccccc] bg-white px-3 text-xs" onClick={() => navigate('/settings')}>
            {t('portal.setUpAutoPay')}
          </button>
        </section>
        <section className="rounded-md border border-[#cccccc] bg-white p-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-bold">{t('portal.latestStatement')}</h2>
            <button type="button" aria-label={t('portal.print')} className="h-8 rounded-md border border-[#cccccc] px-2 text-xs" onClick={() => window.print()}>
              {t('portal.print')}
            </button>
          </div>
          <p className="mt-2.5 text-2xl font-bold tracking-tight">$48,320.00</p>
          <p className="mt-0.5 text-xs text-[#767676]">{t('portal.julyClosing')}</p>
          <button type="button" className="mt-3.5 h-8 rounded-md border border-[#cccccc] bg-white px-3 text-xs" onClick={() => navigate('/statements/july-2026')}>
            {t('portal.viewStatement')}
          </button>
        </section>
    </div>
  );
};

export default SideCards;
