import { creditLines } from 'src/api/mock/portalFixture';
import { money } from 'src/app/portal/money';
import { usePortalSession } from 'src/app/portal/PortalSession';
import { t } from 'src/locales';

const AvailableCredits = () => {
  const session = usePortalSession();
  const lines = creditLines(session.payCredits);
  const selected = lines.filter((credit) => session.payCredits[credit.ref]);
  return (
    <section className="mt-4 rounded-md border border-[#cccccc] bg-white p-4">
      <h2 className="text-base font-bold">{t('portal.availableCredits')}</h2>
      <p className="text-sm text-[#525252]">
        {t('portal.creditsAvailableSummary', { count: lines.length, amount: money(lines.reduce((sum, credit) => sum + credit.amount, 0)) })}
        {' · '}
        {t('portal.selectedCount', { count: selected.length })}
      </p>
      <ul className="mt-3 divide-y divide-[#cccccc]">
        {lines.map((credit) => (
          <li key={credit.ref} className="flex items-center gap-3 py-2 text-sm">
            <input type="checkbox" aria-label={credit.ref} checked={!!session.payCredits[credit.ref]} onChange={() => session.togglePayCredit(credit.ref)} />
            <span>{credit.ref}</span>
            <span className="text-[#525252]">{credit.source}</span>
            <span className="ml-auto font-bold">{money(credit.amount)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

const PaymentSchedule = () => {
  const session = usePortalSession();
  return (
    <section className="mt-4 rounded-md border border-[#cccccc] bg-white p-4">
      <h2 className="text-base font-bold">{t('portal.paymentDate')}</h2>
      <label className="mt-3 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={!!session.scheduleDate} onChange={() => session.setScheduleDate(session.scheduleDate ? '' : '2026-08-19')} />
        {t('portal.scheduleFuture')}
      </label>
      {session.scheduleDate && (
        <input type="date" className="mt-2 h-10 rounded-md border border-[#cccccc] px-3" value={session.scheduleDate} onChange={(event) => session.setScheduleDate(event.target.value)} />
      )}
      <label className="mt-3 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={session.enrollAutopay} onChange={() => session.setEnrollAutopay(!session.enrollAutopay)} />
        {t('portal.enrollAutopay')}
      </label>
    </section>
  );
};

export { PaymentSchedule };
export default AvailableCredits;
