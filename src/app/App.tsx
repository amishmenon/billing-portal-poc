import { useState } from 'react';

import AppShell from 'src/app/layout/AppShell';
import { PortalSession } from 'src/app/portal/PortalSession';
import Routes from 'src/Routes';
import type { AccountId } from 'src/types/billing';

export function App() {
  const [accountId, setAccountId] = useState<AccountId>('account-power');

  return (
    <AppShell accountId={accountId} onAccountChange={setAccountId}>
      <PortalSession>
        <Routes accountId={accountId} />
      </PortalSession>
    </AppShell>
  );
}
