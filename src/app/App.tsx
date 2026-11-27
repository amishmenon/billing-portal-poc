import { useState } from 'react';
import { Link, Navigate, Route, Routes } from 'react-router-dom';

import { getExternalUrlConfig } from '../config/externalUrls';
import { OpenInvoicesPage } from '../features/invoices/OpenInvoicesPage';
import type { AccountId, BillingAccount } from '../types/billing';

export const accounts: BillingAccount[] = [
  { id: 'account-power', name: 'Power Plumbing Group', accountNumber: '10004218' },
  { id: 'account-summit', name: 'Summit Mechanical LLC', accountNumber: '10007844' }
];

export function App() {
  const [accountId, setAccountId] = useState<AccountId>('account-power');
  const { maxPortalUrl } = getExternalUrlConfig();

  return (
    <div className="app">
      <header className="shell-header">
        <div className="shell-header__inner">
          <a className="brand" href={maxPortalUrl} aria-label="Back to maX Portal">
            <span className="brand__max">maX</span>
            <span className="brand__divider" aria-hidden="true" />
            <span>Billing Portal</span>
          </a>
          <span className="poc-label">POC — synthetic data</span>
          <div className="account-control">
            <label htmlFor="account-selector">Bill-to account</label>
            <select
              id="account-selector"
              value={accountId}
              onChange={(event) => setAccountId(event.target.value as AccountId)}
            >
              {accounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.name} · {account.accountNumber}
                </option>
              ))}
            </select>
          </div>
          <a className="back-link" href={maxPortalUrl}>
            Back to maX Portal
          </a>
        </div>
      </header>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/invoices/open" replace />} />
          <Route path="/invoices/open" element={<OpenInvoicesPage accountId={accountId} />} />
          <Route
            path="*"
            element={
              <section className="state-panel">
                <h1>Page not found</h1>
                <p>The requested Billing Portal POC page does not exist.</p>
                <Link to="/invoices/open">Go to Open Invoices</Link>
              </section>
            }
          />
        </Routes>
      </main>
    </div>
  );
}
