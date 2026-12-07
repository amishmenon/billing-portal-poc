import { useParams } from 'react-router-dom';

import { findInvoice, invoiceLines } from 'src/api/mock/portalFixture';
import { money } from 'src/app/portal/money';
import { t } from 'src/locales';

const InvoiceLines = () => {
  const invoice = findInvoice(useParams().invoiceId || '');
  if (!invoice) return null;
  const lines = invoiceLines(invoice.amount);
  return (
    <section className="mt-4 overflow-hidden rounded-md border border-[#cccccc] bg-white">
      <h3 className="px-4 py-3 text-base font-bold">{t('portal.invoiceDetails')}</h3>
      <dl className="grid gap-2 px-4 pb-3 text-sm md:grid-cols-2">
        <div><dt className="text-[#525252]">{t('portal.invoiceNumber')}</dt><dd>{invoice.id}</dd></div>
        <div><dt className="text-[#525252]">{t('portal.customerPo')}</dt><dd>{invoice.po}</dd></div>
        <div><dt className="text-[#525252]">{t('portal.salesOrder')}</dt><dd>{invoice.so}</dd></div>
        <div><dt className="text-[#525252]">{t('portal.jobRelease')}</dt><dd>{invoice.job}</dd></div>
        <div><dt className="text-[#525252]">{t('portal.terms')}</dt><dd>2% 10TH NET EOM</dd></div>
        <div><dt className="text-[#525252]">{t('portal.orderShipDate')}</dt><dd>{invoice.date} / {invoice.date}</dd></div>
        <div><dt className="text-[#525252]">{t('portal.salesperson')}</dt><dd>Terry Laubacher / Sean Hickok</dd></div>
      </dl>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs">
              {[t('portal.productId'), t('portal.description'), t('portal.orderQty'), t('portal.shipQty'), t('portal.unitPrice'), t('portal.extPrice')].map((label) => (
                <th key={label} className="border-y border-[#cccccc] px-3 py-3">{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {lines.map((line) => (
              <tr key={line.sku}>
                <td className="border-b border-[#cccccc] px-3 py-3">{line.sku}</td>
                <td className="border-b border-[#cccccc] px-3 py-3">
                  {line.desc}
                  <span className="block text-xs text-[#767676]">{line.pn}</span>
                  {line.serial && <span className="block text-xs text-[#767676]">{line.serial}</span>}
                </td>
                <td className="border-b border-[#cccccc] px-3 py-3">{line.qty} ea</td>
                <td className="border-b border-[#cccccc] px-3 py-3">{line.qty} ea</td>
                <td className="border-b border-[#cccccc] px-3 py-3">{line.unit.toLocaleString('en-US', { minimumFractionDigits: 3, maximumFractionDigits: 3 })} ea</td>
                <td className="border-b border-[#cccccc] px-3 py-3">{money(line.ext)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default InvoiceLines;
