import { Link, Outlet, useLocation } from 'react-router-dom';

import AccountSummary from 'src/app/layout/AccountSummary';
import BillingTabs from 'src/app/layout/BillingTabs';
import { t } from 'src/locales';

const BillingFrame = () => {
  const { pathname } = useLocation();
  const relative = pathname.replace(/^\/invoices-v2/, '') || '/';
  const payFlow = relative.startsWith('/payment');

  return (
    <div className="min-h-screen bg-[#f2f5f7] text-[#222222]">
      {!payFlow && <AccountSummary />}
      {!payFlow && <BillingTabs />}
      {payFlow && (
        <div className="mx-auto max-w-[1280px] px-6 pt-2">
          <nav aria-label={t('portal.reviewPayment')} className="flex min-h-12 items-center border-b border-[#cccccc]">
            <Link to="/invoices" className="inline-flex items-center gap-1.5 text-sm text-[#222222] hover:underline">
              {t('portal.backToInvoices')}
            </Link>
          </nav>
        </div>
      )}
      <div className="mx-auto max-w-[1280px] px-6 pb-16 pt-5">
        <Outlet />
      </div>
    </div>
  );
};

export default BillingFrame;
