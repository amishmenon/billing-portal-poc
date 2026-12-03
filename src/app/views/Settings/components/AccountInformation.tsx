import { ACCOUNT } from 'src/api/mock/portalFixture';
import { t } from 'src/locales';

const Field = ({ label, value }: { label: string; value: string }) => (
  <div>
    <div className="text-xs leading-4 text-[#525252]">{label}</div>
    <div className="mt-1 whitespace-pre-line text-sm leading-5 text-[#222222]">{value}</div>
  </div>
);

const AccountInformation = () => (
  <section id="settings-account" aria-labelledby="settings-account-title" className="rounded-md border border-[#cccccc] bg-white">
    <div className="border-b border-[#cccccc] px-8 py-4">
      <h2 id="settings-account-title" className="text-base font-bold leading-5 text-[#222222]">
        {t('portal.accountInformation')}
      </h2>
    </div>
    <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-x-6 gap-y-5 px-8 py-6">
      <Field label={t('portal.company')} value={ACCOUNT.name} />
      <Field label={t('portal.accountNumberLabel')} value={ACCOUNT.accountNumber} />
      <Field label={t('portal.billTo')} value={ACCOUNT.billTo} />
      <Field label={t('portal.branch')} value={ACCOUNT.branch} />
      <Field label={t('portal.billingAddressTitle')} value={ACCOUNT.billingAddress.join('\n')} />
      <Field label={t('portal.termsTitle')} value={ACCOUNT.terms} />
    </div>
  </section>
);

export default AccountInformation;
