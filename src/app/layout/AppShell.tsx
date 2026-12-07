import type { ReactNode } from 'react';

import { getExternalUrlConfig } from 'src/config/externalUrls';
import { t } from 'src/locales';
import type { AccountId, BillingAccount } from 'src/types/billing';

const accounts: BillingAccount[] = [
  { id: 'account-power', name: 'Power Plumbing Group', accountNumber: '10004218' },
  { id: 'account-summit', name: 'Summit Mechanical LLC', accountNumber: '10007844' }
];

type AppShellProps = {
  accountId: AccountId;
  onAccountChange: (accountId: AccountId) => void;
  children: ReactNode;
};

const AppShell = ({ accountId, onAccountChange, children }: AppShellProps) => {
  const { maxPortalUrl } = getExternalUrlConfig();

  return (
    <div className="app">
      <header className="shell-header">
        <div className="shell-header__inner">
          <a className="brand" href={maxPortalUrl} aria-label={t('app.backToMax')}>
            <span className="brand__max">maX</span>
            <span className="brand__divider" aria-hidden="true" />
            <span>{t('app.brand')}</span>
          </a>
          <span className="poc-label">{t('app.pocLabel')}</span>
          <div className="account-control">
            <label htmlFor="account-selector">{t('app.billToAccount')}</label>
            <select
              id="account-selector"
              value={accountId}
              onChange={(event) => onAccountChange(event.target.value as AccountId)}
            >
              {accounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.name} · {account.accountNumber}
                </option>
              ))}
            </select>
          </div>
          <a className="back-link" href={maxPortalUrl}>
            {t('app.backToMax')}
          </a>
        </div>
      </header>
      <main className="main-content">{children}</main>
    </div>
  );
};

export default AppShell;
