import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { DELIVERY_AUDIT, INVOICES } from 'src/api/mock/portalFixture';
import { usePortalSession } from 'src/app/portal/PortalSession';
import Modal from 'src/components/Modal';
import StatusBadge from 'src/components/StatusBadge';
import { t } from 'src/locales';

const StatementPayCard = () => {
  const navigate = useNavigate();
  const session = usePortalSession();
  return (
    <section className="mt-4 rounded-md border border-[#cccccc] bg-white p-4">
      <h2 className="text-base font-bold">{t('portal.julyBalance')}</h2>
      <p className="mt-2 text-2xl font-bold">$48,320.00</p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          className="h-10 rounded-md bg-[#007fab] px-4 text-sm text-white"
          onClick={() => {
            session.selectMany(INVOICES.filter((invoice) => invoice.status !== 'Closed').map((invoice) => ({ id: invoice.id, balance: invoice.balance })), true);
            navigate('/payment/review');
          }}
        >
          {t('portal.payStatementBalance')}
        </button>
        <button type="button" className="h-10 rounded-md border border-[#cccccc] px-4 text-sm" onClick={() => navigate('/invoices')}>
          {t('portal.payByInvoice')}
        </button>
      </div>
    </section>
  );
};

const DeliveryAudit = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="mt-4 text-sm font-bold text-[#007fab]" onClick={() => setOpen(true)}>
        {t('portal.deliveryAudit')}
      </button>
      <Modal open={open} title={t('portal.deliveryAudit')} onClose={() => setOpen(false)}>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs">
              {[t('portal.emailAddress'), t('portal.recipientType'), t('portal.sent'), t('portal.status')].map((label) => (
                <th key={label} className="py-2">{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DELIVERY_AUDIT.map((row) => (
              <tr key={row[0]}>
                <td className="py-2">{row[0]}</td>
                <td>{row[1]}</td>
                <td>{row[2]}</td>
                <td><StatusBadge status={row[3]} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Modal>
    </>
  );
};

const HistoricalRequest = () => {
  const [sent, setSent] = useState(false);
  return (
    <div className="mt-4">
      <button type="button" className="h-9 rounded-md border border-[#cccccc] bg-white px-3 text-xs" onClick={() => setSent(true)}>
        {t('portal.requestHistorical')}
      </button>
      {sent && <p className="mt-2 text-sm text-[#006d37]">{t('portal.historicalRequested')}</p>}
    </div>
  );
};

export { DeliveryAudit, HistoricalRequest };
export default StatementPayCard;
