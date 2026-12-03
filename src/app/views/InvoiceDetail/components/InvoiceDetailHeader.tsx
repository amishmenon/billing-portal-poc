import { Link, useNavigate, useParams } from 'react-router-dom';

import { findInvoice } from 'src/api/mock/portalFixture';
import { downloadCsv, mailAbout } from 'src/app/portal/money';
import { usePortalSession } from 'src/app/portal/PortalSession';
import { t } from 'src/locales';

const InvoiceDetailHeader = () => {
  const { invoiceId = '' } = useParams();
  const navigate = useNavigate();
  const session = usePortalSession();
  const invoice = findInvoice(invoiceId);
  if (!invoice) return <p className="text-sm">{t('portal.documentUnavailable')}</p>;
  const status = session.disputed[invoice.id] ? 'Disputed' : invoice.status;

  return (
    <header className="rounded-md border border-[#cccccc] bg-white p-4">
      <Link to="/invoices" className="text-sm text-[#007fab]">{t('portal.backToOpen')}</Link>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <h2 className="text-2xl font-bold">{invoice.id}</h2>
        <span className="text-sm text-[#525252]">{status}</span>
        <div className="ml-auto flex flex-wrap gap-2">
          <button type="button" className="h-8 rounded-md border border-[#cccccc] px-3 text-xs" onClick={() => (invoice.noPrint ? mailAbout(invoice.id) : downloadCsv(`${invoice.id}.csv`, [['Invoice', invoice.id]]))}>
            {invoice.noPrint ? t('portal.requestPdf') : t('portal.downloadPdf')}
          </button>
          <button type="button" className="h-8 rounded-md border border-[#cccccc] px-3 text-xs" onClick={() => window.print()}>{t('portal.print')}</button>
          <button type="button" className="h-8 rounded-md border border-[#cccccc] px-3 text-xs" onClick={() => (invoice.pod ? downloadCsv(`${invoice.id}-pod.csv`, [['POD', invoice.id]]) : mailAbout(t('portal.requestPod')))}>
            {invoice.pod ? t('portal.downloadPod') : t('portal.requestPod')}
          </button>
          <button type="button" className="h-8 rounded-md border border-[#cccccc] px-3 text-xs" onClick={() => session.markDisputed(invoice.id)}>{t('portal.dispute')}</button>
          <button
            type="button"
            className="h-8 rounded-md bg-[#007fab] px-3 text-xs text-white"
            onClick={() => {
              session.toggleInvoice(invoice.id, invoice.balance);
              navigate('/payment/review');
            }}
          >
            {t('portal.payThisInvoice')}
          </button>
        </div>
      </div>
      {invoice.noPrint && <p className="mt-3 text-sm text-[#525252]">{t('portal.documentUnavailable')}</p>}
    </header>
  );
};

export default InvoiceDetailHeader;
