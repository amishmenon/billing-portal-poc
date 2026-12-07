import { useState } from 'react';

import { NOTIFICATIONS } from 'src/api/mock/portalFixture';
import SettingsSelect from 'src/app/views/Settings/components/SettingsSelect';
import { t } from 'src/locales';

const AutoPaySettings = () => {
  const [enrolled, setEnrolled] = useState(false);
  const [method, setMethod] = useState('chase');
  const [when, setWhen] = useState('due');
  return (
    <section id="settings-autopay" aria-labelledby="settings-autopay-title" className="rounded-md border border-[#cccccc] bg-white">
      <div className="border-b border-[#cccccc] px-8 py-4">
        <h2 id="settings-autopay-title" className="text-base font-bold leading-5 text-[#222222]">
          {t('portal.autoPay')}
        </h2>
        <p className="mt-1 text-xs leading-4 text-[#525252]">{t('portal.autopayHelp')}</p>
      </div>
      <div className="px-8 py-6">
        <label className="flex cursor-pointer items-center gap-2 text-sm font-bold leading-5 text-[#222222]">
          <input type="checkbox" checked={enrolled} onChange={() => setEnrolled((value) => !value)} className="h-[15px] w-[15px] accent-[#007fab]" />
          {t('portal.enrollInAutopay')}
        </label>
        <div className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-x-6 gap-y-4">
          <div>
            <label htmlFor="set-ap-method" className="mb-2 block text-xs leading-4 text-[#525252]">
              {t('portal.paymentMethod')}
            </label>
            <SettingsSelect id="set-ap-method" value={method} onChange={(event) => setMethod(event.target.value)}>
              <option value="chase">{t('portal.chaseChecking')}</option>
              <option value="visa">{t('portal.visaBusiness')}</option>
            </SettingsSelect>
          </div>
          <div>
            <label htmlFor="set-ap-charge" className="mb-2 block text-xs leading-4 text-[#525252]">
              {t('portal.chargeOn')}
            </label>
            <SettingsSelect id="set-ap-charge" value={when} onChange={(event) => setWhen(event.target.value)}>
              <option value="due">{t('portal.statementDue')}</option>
              <option value="before">{t('portal.threeDaysBefore')}</option>
              <option value="25">{t('portal.day25')}</option>
            </SettingsSelect>
          </div>
        </div>
        <p className="mt-5 rounded-md border border-[#e3e3e3] bg-[#f2f5f7] px-4 py-3 text-xs leading-relaxed text-[#525252]">
          {t('portal.autopayNote')}
        </p>
      </div>
    </section>
  );
};

const NotificationSettings = () => {
  const [flags, setFlags] = useState<boolean[]>([true, false, true, true, true, true, true, true]);
  return (
    <section id="settings-notifications" aria-labelledby="settings-notifications-title" className="rounded-md border border-[#cccccc] bg-white">
      <div className="border-b border-[#cccccc] px-8 py-4">
        <h2 id="settings-notifications-title" className="text-base font-bold leading-5 text-[#222222]">
          {t('portal.notifications')}
        </h2>
        <p className="mt-1 text-xs leading-4 text-[#525252]">{t('portal.notificationsHelp')}</p>
      </div>
      <div className="px-8 pb-2 pt-1">
        {NOTIFICATIONS.map(([label, help], index) => {
          const on = flags[index];
          return (
            <div key={label} className={`flex items-center gap-4 py-4 ${index < NOTIFICATIONS.length - 1 ? 'border-b border-[#cccccc]' : ''}`}>
              <span className="min-w-0 flex-1">
                <span className="block text-sm leading-5 text-[#222222]">{label}</span>
                <span className="mt-0.5 block text-xs leading-4 text-[#525252]">{help}</span>
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={on}
                aria-label={label}
                className={`flex h-[22px] w-10 shrink-0 items-center rounded-full border px-0.5 ${
                  on ? 'justify-end border-[#007fab] bg-[#007fab]' : 'justify-start border-[#cccccc] bg-[#e3e3e3]'
                }`}
                onClick={() => setFlags((current) => current.map((value, item) => (item === index ? !value : value)))}
              >
                <span className="block h-4 w-4 rounded-full bg-white shadow" />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export { NotificationSettings };
export default AutoPaySettings;
