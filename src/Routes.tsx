import { Navigate, Route, Routes as Switch } from 'react-router-dom';

import NotFound from 'src/app/views/NotFound';
import OpenInvoicesPage from 'src/app/views/OpenInvoices';
import type { AccountId } from 'src/types/billing';

type RoutesProps = {
  accountId: AccountId;
  onSearchChange?: (search: string) => void;
};

const Routes: React.FC<RoutesProps> = ({ accountId, onSearchChange }) => (
  <Switch>
    <Route path="/" element={<Navigate to="/invoices/open" replace />} />
    <Route path="/invoices/open" element={<OpenInvoicesPage accountId={accountId} onSearchChange={onSearchChange} />} />
    <Route path="*" element={<NotFound />} />
  </Switch>
);

export default Routes;
