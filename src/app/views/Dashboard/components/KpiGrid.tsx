import { useNavigate } from 'react-router-dom';

import { INVOICES, currentBalance, pastDueBalance, pastDueCount } from 'src/api/mock/portalFixture';
import { money } from 'src/app/portal/money';
import { t } from 'src/locales';

const cards = () => [
  {
    label: t('portal.openInvoices'),
    value: String(INVOICES.length),
    sub: t('portal.awaitingPayment'),
    color: '#222222',
    tile: 'bg-[#007fab]',
    to: '/invoices',
    icon: 'M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z'
  },
  {
    label: t('portal.currentBalance'),
    value: money(currentBalance()),
    sub: t('portal.notYetDue'),
    color: '#222222',
    tile: 'bg-[#003057]',
    to: '/statements',
    icon: 'M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z'
  },
  {
    label: t('portal.pastDue'),
    value: money(pastDueBalance()),
    sub: t('portal.invoicesOverdue', { count: pastDueCount() }),
    color: '#b91c1c',
    tile: 'bg-[#b91c1c]',
    to: '/invoices',
    icon: 'M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z'
  },
  {
    label: t('portal.paidYearToDate'),
    value: '$85,856.50',
    sub: t('portal.lastPayment'),
    color: '#222222',
    tile: 'bg-[#006d37]',
    to: '/history',
    icon: 'M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z'
  }
];

const KpiGrid = () => {
  const navigate = useNavigate();
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4 rounded-2xl border border-[#cccccc] bg-white p-4">
      {cards().map((card) => (
        <button
          key={card.label}
          type="button"
          onClick={() => navigate(card.to)}
          className="flex flex-col gap-2.5 rounded-lg border border-[#f2f5f7] bg-[#f2f5f7] p-3.5 text-left hover:border-[#007fab] hover:bg-[#e5eaee]"
        >
          <span className={`flex h-[34px] w-[34px] items-center justify-center rounded-lg text-white ${card.tile}`}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d={card.icon} />
            </svg>
          </span>
          <span className="text-sm font-semibold text-[#525252]">{card.label}</span>
          <span className="text-[26px] font-bold leading-7 tracking-tight" style={{ color: card.color }}>
            {card.value}
          </span>
          <span className="text-xs text-[#525252]">{card.sub}</span>
        </button>
      ))}
    </div>
  );
};

export default KpiGrid;
