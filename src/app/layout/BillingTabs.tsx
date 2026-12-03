import { NavLink, useLocation } from 'react-router-dom';

import { t } from 'src/locales';

const tabs = [
  { to: '/', label: 'portal.customerDashboard' as const, match: (path: string) => path === '/' },
  { to: '/invoices', label: 'portal.invoices' as const, match: (path: string) => path.startsWith('/invoices') && path !== '/invoices/open' },
  { to: '/statements', label: 'portal.statements' as const, match: (path: string) => path.startsWith('/statements') },
  { to: '/credits', label: 'portal.credits' as const, match: (path: string) => path.startsWith('/credits') },
  { to: '/history', label: 'portal.paymentHistory' as const, match: (path: string) => path.startsWith('/history') },
  { to: '/settings', label: 'portal.settings' as const, match: (path: string) => path.startsWith('/settings') }
];

const BillingTabs = () => {
  const { pathname } = useLocation();
  const relative = pathname.replace(/^\/invoices-v2/, '') || '/';

  return (
    <div className="mx-auto max-w-[1280px] px-6 pt-2">
      <div role="tablist" aria-label={t('portal.invoices')} className="flex flex-wrap gap-8 border-b border-[#cccccc]">
        {tabs.map((tab) => {
          const selected = tab.match(relative);
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              role="tab"
              aria-selected={selected}
              end={tab.to === '/'}
              className={`-mb-px border-b-2 py-3 text-base leading-5 ${
                selected ? 'border-[#007fab] font-bold text-[#007fab]' : 'border-transparent font-normal text-[#525252]'
              }`}
            >
              {t(tab.label)}
            </NavLink>
          );
        })}
      </div>
    </div>
  );
};

export default BillingTabs;
