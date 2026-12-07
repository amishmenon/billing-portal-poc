import { Fragment } from 'react';

import { PAYMENT_INVOICES, PAYMENTS } from 'src/api/mock/portalFixture';
import { downloadCsv, money } from 'src/app/portal/money';
import StatusBadge from 'src/components/StatusBadge';
import { t } from 'src/locales';

type PaymentRow = (typeof PAYMENTS)[number];

type PaymentTableProps = {
  rows: PaymentRow[];
  open: string | null;
  onToggle: (confirmation: string) => void;
};

const PaymentTable = ({ rows, open, onToggle }: PaymentTableProps) => (
  <div className="mt-4 overflow-hidden rounded-md border border-[#cccccc] bg-white">
    <table className="w-full border-collapse text-sm">
      <thead>
        <tr className="text-left text-xs">
          {[t('portal.date'), t('portal.method'), t('portal.confirmationNumber'), t('portal.applied'), t('portal.amount'), t('portal.status'), t('portal.receipt')].map(
            (label) => (
              <th key={label} className="border-b border-[#cccccc] px-3 py-3">
                {label}
              </th>
            )
          )}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <Fragment key={row.confirmation}>
            <tr>
              <td className="border-b border-[#cccccc] px-3 py-3">
                {row.date}
                <span className="block text-xs text-[#767676]">{row.time}</span>
              </td>
              <td className="border-b border-[#cccccc] px-3 py-3">
                {row.method}
                <span className="block text-xs text-[#767676]">{row.methodDetail}</span>
              </td>
              <td className="border-b border-[#cccccc] px-3 py-3">{row.confirmation}</td>
              <td className="border-b border-[#cccccc] px-3 py-3">
                <button type="button" className="text-[#007fab] underline" onClick={() => onToggle(row.confirmation)}>
                  {row.applied}
                </button>
              </td>
              <td className="border-b border-[#cccccc] px-3 py-3">{money(row.amount)}</td>
              <td className="border-b border-[#cccccc] px-3 py-3">
                <StatusBadge status={row.status} />
              </td>
              <td className="border-b border-[#cccccc] px-3 py-3">
                <button type="button" className="text-xs text-[#007fab]" onClick={() => downloadCsv(`${row.confirmation}.csv`, [['Receipt', row.confirmation]])}>
                  {t('portal.receipt')}
                </button>
              </td>
            </tr>
            {open === row.confirmation && (
              <tr>
                <td colSpan={7} className="bg-[#f2f5f7] px-4 py-3">
                  <p className="mb-2 text-xs font-bold">{t('portal.invoicesApplied')}</p>
                  {(PAYMENT_INVOICES[row.confirmation] || []).map((invoice) => (
                    <p key={invoice.id} className="text-sm">
                      {invoice.id} · {invoice.job} · {invoice.amount} · {invoice.note}
                    </p>
                  ))}
                  <p className="mt-2 text-sm font-bold">
                    {t('portal.totalApplied')} {money(row.amount)}
                  </p>
                </td>
              </tr>
            )}
          </Fragment>
        ))}
      </tbody>
    </table>
  </div>
);

export default PaymentTable;
