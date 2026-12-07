import { useNavigate } from 'react-router-dom';

import { creditLines } from 'src/api/mock/portalFixture';
import { money } from 'src/app/portal/money';
import { usePortalSession } from 'src/app/portal/PortalSession';
import AddPaymentMethod from 'src/app/views/PaymentMethod/components/AddPaymentMethod';
import SavedMethods from 'src/app/views/PaymentMethod/components/SavedMethods';
import PaymentSteps from 'src/features/payment/PaymentSteps';
import PaymentSummary from 'src/features/payment/PaymentSummary';
import { t } from 'src/locales';

const PaymentMethodPage = () => {
  const navigate = useNavigate();
  const session = usePortalSession();
  const subtotal = Object.values(session.selection).reduce((sum, value) => sum + (Number(value) || 0), 0);
  const credits = creditLines(session.payCredits)
    .filter((credit) => session.payCredits[credit.ref])
    .reduce((sum, credit) => sum + credit.amount, 0);
  const due = money(Math.max(subtotal - credits, 0));
  return (
    <div>
      <PaymentSteps current={2} />
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div>
          <h2 className="mb-3 text-base font-bold">{t('portal.paymentMethods')}</h2>
          <SavedMethods />
          <AddPaymentMethod />
        </div>
        <PaymentSummary
          action={
            <div className="space-y-2">
              <button type="button" className="h-10 w-full rounded-md border border-[#cccccc] text-sm" onClick={() => navigate('/payment/review')}>
                {t('portal.backToReview')}
              </button>
              <button type="button" className="h-10 w-full rounded-md bg-[#007fab] text-sm text-white" onClick={() => navigate('/payment/confirmation')}>
                {t('portal.payNow', { amount: due })}
              </button>
            </div>
          }
        />
      </div>
    </div>
  );
};

export default PaymentMethodPage;
