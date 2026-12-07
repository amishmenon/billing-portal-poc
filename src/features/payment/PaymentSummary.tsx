import type { ReactNode } from 'react';

import { creditLines } from 'src/api/mock/portalFixture';
import { money } from 'src/app/portal/money';
import { usePortalSession } from 'src/app/portal/PortalSession';
import { t } from 'src/locales';

const PaymentSummary = ({ action }: { action?: ReactNode }) => {
  const session = usePortalSession();
  const subtotal = Object.values(session.selection).reduce((sum, value) => sum + (Number(value) || 0), 0);
  const credits = creditLines(session.payCredits)
    .filter((credit) => session.payCredits[credit.ref])
    .reduce((sum, credit) => sum + credit.amount, 0);
  const due = Math.max(subtotal - credits, 0);
  return (
    <aside className="rounded-md border border-[#cccccc] bg-white p-4">
      <h2 className="text-base font-bold">{t('portal.paymentSummary')}</h2>
      <dl className="mt-3 space-y-2 text-sm">
        <div className="flex justify-between"><dt>{t('portal.invoicesSelected')}</dt><dd>{Object.keys(session.selection).length}</dd></div>
        <div className="flex justify-between"><dt>{t('portal.subtotal')}</dt><dd>{money(subtotal)}</dd></div>
        <div className="flex justify-between"><dt>{t('portal.creditsApplied')}</dt><dd>{credits ? `− ${money(credits)}` : '$0.00'}</dd></div>
        <div className="flex justify-between border-t border-[#e3e3e3] pt-2 font-bold"><dt>{t('portal.totalDue')}</dt><dd>{money(due)}</dd></div>
      </dl>
      {action && <div className="mt-4">{action}</div>}
    </aside>
  );
};

export default PaymentSummary;
