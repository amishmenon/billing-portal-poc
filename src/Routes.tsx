import { Route, Routes as Switch } from 'react-router-dom';

import BillingFrame from 'src/app/layout/BillingFrame';
import CreditsPage from 'src/app/views/Credits';
import DashboardPage from 'src/app/views/Dashboard';
import InvoiceDetailPage from 'src/app/views/InvoiceDetail';
import InvoicesPage from 'src/app/views/Invoices';
import NotFound from 'src/app/views/NotFound';
import OpenInvoicesPage from 'src/app/views/OpenInvoices';
import PaymentConfirmationPage from 'src/app/views/PaymentConfirmation';
import PaymentHistoryPage from 'src/app/views/PaymentHistory';
import PaymentMethodPage from 'src/app/views/PaymentMethod';
import PaymentReviewPage from 'src/app/views/PaymentReview';
import SettingsPage from 'src/app/views/Settings';
import StatementDetailPage from 'src/app/views/StatementDetail';
import StatementsPage from 'src/app/views/Statements';
import type { AccountId } from 'src/types/billing';

type RoutesProps = {
  accountId: AccountId;
  onSearchChange?: (search: string) => void;
};

const Routes: React.FC<RoutesProps> = ({ accountId, onSearchChange }) => (
  <Switch>
    <Route element={<BillingFrame />}>
      <Route index element={<DashboardPage />} />
      <Route path="invoices" element={<InvoicesPage />} />
      <Route path="invoices/:invoiceId" element={<InvoiceDetailPage />} />
      <Route path="statements" element={<StatementsPage />} />
      <Route path="statements/:statementId" element={<StatementDetailPage />} />
      <Route path="credits" element={<CreditsPage />} />
      <Route path="history" element={<PaymentHistoryPage />} />
      <Route path="settings" element={<SettingsPage />} />
      <Route path="payment/review" element={<PaymentReviewPage />} />
      <Route path="payment/method" element={<PaymentMethodPage />} />
      <Route path="payment/confirmation" element={<PaymentConfirmationPage />} />
    </Route>
    <Route path="/invoices/open" element={<OpenInvoicesPage accountId={accountId} onSearchChange={onSearchChange} />} />
    <Route path="*" element={<NotFound />} />
  </Switch>
);

export default Routes;
