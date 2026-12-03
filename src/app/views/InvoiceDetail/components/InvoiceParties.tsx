import { useParams } from 'react-router-dom';

import { ACCOUNT, findInvoice } from 'src/api/mock/portalFixture';
import { money } from 'src/app/portal/money';
import { t } from 'src/locales';

const InvoiceParties = () => {
  const invoice = findInvoice(useParams().invoiceId || '');
  if (!invoice) return null;
  const fields = [
    [t('portal.invoiceDate'), invoice.date],
    [t('portal.dueDateLabel'), invoice.due],
    [t('portal.customerNo'), '1061921'],
    [t('portal.invoiceAmountLabel'), money(invoice.amount)],
    [t('portal.amountDue'), money(invoice.balance)]
  ];
  return (
    <section className="mt-4 grid gap-4 rounded-md border border-[#cccccc] bg-white p-4 md:grid-cols-2">
      <div>
        {fields.map(([label, value]) => (
          <p key={label} className="flex justify-between gap-4 border-b border-[#e3e3e3] py-2 text-sm">
            <span className="text-[#525252]">{label}</span>
            <span className="font-bold">{value}</span>
          </p>
        ))}
      </div>
      <div className="text-sm leading-6">
        <h3 className="font-bold">{t('portal.customerShipping')}</h3>
        <p className="mt-2 font-bold">{t('portal.homeBranch')}</p>
        <p>1152 — ROCKWALL HVAC</p>
        <p>2040 KRISTY LANE</p>
        <p>ROCKWALL, TX 75032-6241</p>
        <p>(469) 433-0002</p>
        <p className="mt-2 font-bold">{t('portal.billToLabel')}</p>
        <p>{ACCOUNT.name}</p>
        {ACCOUNT.billingAddress.map((line) => <p key={line}>{line}</p>)}
        <p className="mt-2 font-bold">{t('portal.shippedTo')}</p>
        <p>{invoice.shipTo}</p>
        <p>{invoice.shipAddr}</p>
        <p className="mt-2"><span className="text-[#525252]">{t('portal.shipVia')}</span> COUNTER SALES</p>
        <p className="mt-2 font-bold">{t('portal.remitTo')}</p>
        <p>REECE HVAC</p>
        <p>PO BOX 841183</p>
        <p>DALLAS, TX 75284-1183</p>
      </div>
    </section>
  );
};

export default InvoiceParties;
