import { useNavigate } from 'react-router-dom';

import AvailableCredits, { PaymentSchedule } from 'src/app/views/PaymentReview/components/AvailableCredits';
import SelectedInvoices from 'src/app/views/PaymentReview/components/SelectedInvoices';
import PaymentSteps from 'src/features/payment/PaymentSteps';
import PaymentSummary from 'src/features/payment/PaymentSummary';
import { usePortalSession } from 'src/app/portal/PortalSession';
import { t } from 'src/locales';

const PaymentReviewPage = () => {
  const navigate = useNavigate();
  const session = usePortalSession();
  return (
    <div>
      <PaymentSteps current={1} />
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div>
          <SelectedInvoices />
          <AvailableCredits />
          <PaymentSchedule />
        </div>
        <PaymentSummary
          action={
            <button
              type="button"
              disabled={!Object.keys(session.selection).length}
              className="h-10 w-full rounded-md bg-[#007fab] text-sm text-white disabled:bg-[#cccccc]"
              onClick={() => navigate('/payment/method')}
            >
              {t('portal.continueToMethod')}
            </button>
          }
        />
      </div>
    </div>
  );
};

export default PaymentReviewPage;
