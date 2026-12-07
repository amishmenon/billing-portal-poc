import { Link } from 'react-router-dom';

import { t } from 'src/locales';

const steps = [
  { n: '1', to: '/payment/review', label: 'portal.reviewPayment' as const },
  { n: '2', to: '/payment/method', label: 'portal.selectMethod' as const },
  { n: '3', to: '/payment/confirmation', label: 'portal.confirmation' as const }
];

const PaymentSteps = ({ current }: { current: 1 | 2 | 3 }) => (
  <ol className="mb-4 flex items-center gap-3 rounded-md border border-[#cccccc] bg-white p-4">
    {steps.map((step, index) => {
      const active = Number(step.n) === current;
      const done = Number(step.n) < current;
      return (
        <li key={step.n} className="flex flex-1 items-center gap-2">
          {index > 0 && <span className={`h-0.5 flex-1 ${done || active ? 'bg-[#006d37]' : 'bg-[#cccccc]'}`} />}
          <Link to={step.to} className={`flex items-center gap-2 ${active ? 'font-bold text-[#222222]' : 'text-[#767676]'}`}>
            <span className={`flex h-7 w-7 items-center justify-center rounded-full border text-xs ${done ? 'border-[#006d37] bg-[#006d37] text-white' : active ? 'border-[#006d37] text-[#006d37]' : 'border-[#cccccc]'}`}>
              {step.n}
            </span>
            <span>
              <span className="block text-xs">{t('portal.stepOf', { step: step.n })}</span>
              {t(step.label)}
            </span>
          </Link>
        </li>
      );
    })}
  </ol>
);

export default PaymentSteps;
