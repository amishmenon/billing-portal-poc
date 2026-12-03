import { ACCOUNT } from 'src/api/mock/portalFixture';
import { t } from 'src/locales';

const AccountSummary = () => (
  <div className="mx-auto max-w-[1280px] px-6 pb-3 pt-6">
    <h1 className="m-0 text-2xl font-bold leading-7 tracking-tight text-[#222222]">{ACCOUNT.name}</h1>
    <dl className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
      <div className="flex items-baseline gap-1.5">
        <dt className="text-xs leading-4 text-[#525252]">{t('portal.account')}</dt>
        <dd className="m-0 text-sm font-bold tabular-nums text-[#222222]">{ACCOUNT.accountNumber}</dd>
      </div>
      <div className="flex items-baseline gap-1.5 border-l border-[#cccccc] pl-4">
        <dt className="text-xs leading-4 text-[#525252]">{t('portal.billTo')}</dt>
        <dd className="m-0 text-sm font-bold tabular-nums text-[#222222]">{ACCOUNT.billTo}</dd>
      </div>
      <div className="flex items-baseline gap-1.5 border-l border-[#cccccc] pl-4">
        <dt className="text-xs leading-4 text-[#525252]">{t('portal.branch')}</dt>
        <dd className="m-0 text-sm font-bold tabular-nums text-[#222222]">{ACCOUNT.branch}</dd>
      </div>
    </dl>
  </div>
);

export default AccountSummary;
