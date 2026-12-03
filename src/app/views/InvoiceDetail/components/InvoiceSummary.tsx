import { useNavigate, useParams } from 'react-router-dom';

import { findInvoice, invoiceMoneyParts } from 'src/api/mock/portalFixture';
import { money } from 'src/app/portal/money';
import { usePortalSession } from 'src/app/portal/PortalSession';
import { t } from 'src/locales';

const InvoiceSummary = () => {
  const navigate = useNavigate();
  const session = usePortalSession();
  const invoice = findInvoice(useParams().invoiceId || '');
  if (!invoice) return null;
  const parts = invoiceMoneyParts(invoice.amount, invoice.balance);
  const rows = [
    [t('portal.subtotalItems', { count: 4 }), money(parts.subtotal)],
    [t('portal.shipping'), '$0.00'],
    [t('portal.taxRate'), money(parts.tax)],
    [t('portal.invoiceAmount'), money(invoice.amount)],
    [t('portal.paymentsApplied'), parts.paid ? `− ${money(parts.paid)}` : '$0.00'],
    [t('portal.amountDue'), money(invoice.balance)]
  ];
  return (
    <section className="mt-4 rounded-md border border-[#cccccc] bg-white p-4">
      <h3 className="text-base font-bold">{t('portal.invoiceSummary')}</h3>
      <p className="mt-2 text-sm text-[#525252]">{t('portal.termsDiscount')}</p>
      <button
        type="button"
        className="mt-2 h-8 rounded-md border border-[#cccccc] px-3 text-xs"
        onClick={() => {
          const discounted = Math.max(invoice.balance - parts.discount, 0);
          if (!(invoice.id in session.selection)) session.toggleInvoice(invoice.id, discounted);
          session.setPayAmount(invoice.id, discounted.toFixed(2));
          navigate('/payment/review');
        }}
      >
        {t('portal.payWithDiscount')}
      </button>
      <dl className="mt-3">
        {rows.map(([label, value], index) => (
          <div key={label} className={`flex justify-between px-3 py-2 text-sm ${index === rows.length - 1 ? 'bg-[#f2f5f7] font-bold' : 'border-b border-[#e3e3e3]'}`}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default InvoiceSummary;
