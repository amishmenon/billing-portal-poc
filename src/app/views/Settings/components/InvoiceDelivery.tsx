import { useState } from 'react';

import SettingsSelect from 'src/app/views/Settings/components/SettingsSelect';
import { t } from 'src/locales';

const modes = [
  ['email', 'portal.emailPdf', 'portal.emailPdfHelp'],
  ['portal', 'portal.portalOnly', 'portal.portalOnlyHelp'],
  ['both', 'portal.emailAndMail', 'portal.emailAndMailHelp']
] as const;

const InvoiceDelivery = () => {
  const [mode, setMode] = useState('email');
  const [schedule, setSchedule] = useState('daily');
  const [statement, setStatement] = useState('email');
  const [split, setSplit] = useState(true);
  return (
    <section id="settings-delivery" aria-labelledby="settings-delivery-title" className="rounded-md border border-[#cccccc] bg-white">
      <div className="border-b border-[#cccccc] px-8 py-4">
        <h2 id="settings-delivery-title" className="text-base font-bold leading-5 text-[#222222]">
          {t('portal.invoiceDelivery')}
        </h2>
        <p className="mt-1 text-xs leading-4 text-[#525252]">{t('portal.deliveryHelp')}</p>
      </div>
      <div className="px-8 py-6">
        <div role="radiogroup" aria-label={t('portal.deliveryMethod')} className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3">
          {modes.map(([key, label, help]) => (
            <label
              key={key}
              className={`flex cursor-pointer items-start gap-2.5 rounded-md border p-4 ${
                mode === key ? 'border-[#007fab] bg-[#f7fcfe]' : 'border-[#cccccc] bg-white'
              }`}
            >
              <input
                type="radio"
                name="delivery"
                checked={mode === key}
                onChange={() => setMode(key)}
                className="mt-0.5 h-[15px] w-[15px] shrink-0 accent-[#007fab]"
              />
              <span>
                <span className="block text-sm font-bold leading-5 text-[#222222]">{t(label)}</span>
                <span className="mt-1 block text-xs leading-4 text-[#525252]">{t(help)}</span>
              </span>
            </label>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-x-6 gap-y-4 border-t border-[#cccccc] pt-6">
          <div>
            <label htmlFor="set-inv-schedule" className="mb-2 block text-xs leading-4 text-[#525252]">
              {t('portal.invoiceSchedule')}
            </label>
            <SettingsSelect id="set-inv-schedule" value={schedule} onChange={(event) => setSchedule(event.target.value)}>
              <option value="daily">{t('portal.asInvoiced')}</option>
              <option value="weekly">{t('portal.weeklyDigest')}</option>
              <option value="twice">{t('portal.twiceMonthly')}</option>
              <option value="monthly">{t('portal.monthlyWithStatement')}</option>
            </SettingsSelect>
          </div>
          <div>
            <label htmlFor="set-stmt-delivery" className="mb-2 block text-xs leading-4 text-[#525252]">
              {t('portal.statementDelivery')}
            </label>
            <SettingsSelect id="set-stmt-delivery" value={statement} onChange={(event) => setStatement(event.target.value)}>
              <option value="email">{t('portal.firstEmail')}</option>
              <option value="both">{t('portal.firstEmailMail')}</option>
              <option value="portal">{t('portal.portalOnly')}</option>
            </SettingsSelect>
          </div>
        </div>
        <label className="mt-5 flex cursor-pointer items-center gap-2 text-sm leading-5 text-[#222222]">
          <input type="checkbox" checked={split} onChange={() => setSplit((value) => !value)} className="h-[15px] w-[15px] accent-[#007fab]" />
          {t('portal.splitTool')}
        </label>
      </div>
    </section>
  );
};

export default InvoiceDelivery;
