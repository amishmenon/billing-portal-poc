import { Link } from 'react-router-dom';

import { INVOICES, RECEIPT } from 'src/api/mock/portalFixture';
import { downloadCsv, mailAbout, money, parseMoney } from 'src/app/portal/money';
import { allMethods, usePortalSession } from 'src/app/portal/PortalSession';
import PaymentSteps from 'src/features/payment/PaymentSteps';
import StatusBadge from 'src/components/StatusBadge';
import { t } from 'src/locales';

const PaymentConfirmationPage = () => {
  const session = usePortalSession();
  const method = allMethods(session.addedMethods).find((item) => item.key === session.methodKey);
  const rows = Object.keys(session.selection)
    .map((id) => INVOICES.find((invoice) => invoice.id === id))
    .filter((invoice): invoice is NonNullable<typeof invoice> => !!invoice);

  return (
    <div>
      <PaymentSteps current={3} />
      <section className="rounded-md border border-[#cccccc] bg-white p-6">
        <h2 className="text-2xl font-bold text-[#006d37]">{t('portal.paymentSuccessful')}</h2>
        <dl className="mt-4 grid gap-3 text-sm md:grid-cols-2">
          <div><dt className="text-[#525252]">{t('portal.receiptNumber')}</dt><dd className="font-bold">{RECEIPT.number}</dd></div>
          <div><dt className="text-[#525252]">{t('portal.dateAndTime')}</dt><dd>{RECEIPT.when}</dd></div>
          <div><dt className="text-[#525252]">{t('portal.paymentMethod')}</dt><dd>{method ? `${method.name} ${method.detail}` : ''}</dd></div>
        </dl>
        <div className="mt-4 flex gap-2">
          <button type="button" className="h-9 rounded-md border border-[#cccccc] px-3 text-xs" onClick={() => downloadCsv('receipt.csv', [['Receipt', RECEIPT.number]])}>{t('portal.downloadReceipt')}</button>
          <button type="button" className="h-9 rounded-md border border-[#cccccc] px-3 text-xs" onClick={() => mailAbout(RECEIPT.number)}>{t('portal.emailReceipt')}</button>
        </div>
      </section>
      <section className="mt-4 rounded-md border border-[#cccccc] bg-white p-4">
        <h3 className="font-bold">{t('portal.invoicesPaid')}</h3>
        <table className="mt-2 w-full text-sm">
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td className="py-2">{row.id}</td>
                <td>{row.jobLabel}</td>
                <td>{money(parseMoney(session.selection[row.id]))}</td>
                <td><StatusBadge status="Paid" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <nav className="mt-4 flex flex-wrap gap-3 text-sm">
        <Link to="/invoices" className="text-[#007fab]">{t('portal.viewRemaining')}</Link>
        <Link to="/history" className="text-[#007fab]">{t('portal.viewPaymentHistory')}</Link>
        <Link to="/statements" className="text-[#007fab]">{t('portal.viewStatements')}</Link>
      </nav>
    </div>
  );
};

export default PaymentConfirmationPage;
