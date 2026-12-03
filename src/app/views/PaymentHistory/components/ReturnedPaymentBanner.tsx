import { t } from 'src/locales';

const ReturnedPaymentBanner = ({ onReview }: { onReview: () => void }) => (
  <button
    type="button"
    className="mt-4 block w-full rounded-md border border-[#b91c1c] bg-[#fcf7f3] px-4 py-3 text-left text-sm text-[#b91c1c]"
    onClick={onReview}
  >
    {t('portal.returnedBanner')} · {t('portal.reviewAndRetry')}
  </button>
);

export default ReturnedPaymentBanner;
