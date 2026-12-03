import InvoiceDetailHeader from 'src/app/views/InvoiceDetail/components/InvoiceDetailHeader';
import InvoiceLines from 'src/app/views/InvoiceDetail/components/InvoiceLines';
import InvoiceParties from 'src/app/views/InvoiceDetail/components/InvoiceParties';
import InvoiceSummary from 'src/app/views/InvoiceDetail/components/InvoiceSummary';

const InvoiceDetailPage = () => (
  <div>
    <InvoiceDetailHeader />
    <InvoiceParties />
    <InvoiceLines />
    <InvoiceSummary />
  </div>
);

export default InvoiceDetailPage;
