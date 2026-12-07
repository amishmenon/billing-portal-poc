import { useState } from 'react';

import { usePortalSession } from 'src/app/portal/PortalSession';
import { t } from 'src/locales';

const AddPaymentMethod = () => {
  const session = usePortalSession();
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<'ach' | 'card'>('ach');
  const [fields, setFields] = useState<Record<string, string>>({});
  const [makeDefault, setMakeDefault] = useState(false);
  const [autopay, setAutopay] = useState(false);
  const required =
    kind === 'card' ? ['cardName', 'cardNumber', 'cardExp', 'cardCvv', 'addr', 'city', 'state', 'zip'] : ['holder', 'routing', 'account'];
  const ready = required.every((key) => (fields[key] || '').trim());
  const set = (key: string, value: string) => setFields((current) => ({ ...current, [key]: value }));

  return (
    <section className="mt-4 rounded-md border border-dashed border-[#cccccc] bg-white p-4">
      <button type="button" className="text-sm font-bold text-[#007fab]" onClick={() => setOpen((value) => !value)}>
        {t('portal.addNewMethod')}
      </button>
      <p className="text-xs text-[#525252]">{t('portal.addMethodHelp')}</p>
      {open && (
        <form
          className="mt-3 space-y-3"
          onSubmit={(event) => {
            event.preventDefault();
            if (!ready) return;
            const key = `added-${session.addedMethods.length + 1}`;
            const tags = [t('portal.newTag')];
            if (makeDefault) tags.push(t('portal.defaultTag'));
            session.addMethod({
              key,
              name: kind === 'card' ? fields.cardName : t('portal.businessChecking'),
              detail:
                kind === 'card'
                  ? t('portal.addedCardDetail', { last4: fields.cardNumber.slice(-4) })
                  : t('portal.addedBankDetail', { last4: fields.account.slice(-4) }),
              meta: t('portal.requested'),
              tags
            });
            session.setMethodKey(key);
            if (autopay) session.setEnrollAutopay(true);
            setOpen(false);
            setFields({});
            setMakeDefault(false);
          }}
        >
          <div className="flex rounded-full bg-[#f2f5f7] p-1">
            <button type="button" className={`h-10 flex-1 rounded-full text-sm ${kind === 'ach' ? 'bg-[#007fab] text-white' : ''}`} onClick={() => setKind('ach')}>
              {t('portal.bankAccount')}
            </button>
            <button type="button" className={`h-10 flex-1 rounded-full text-sm ${kind === 'card' ? 'bg-[#007fab] text-white' : ''}`} onClick={() => setKind('card')}>
              {t('portal.card')}
            </button>
          </div>
          {kind === 'ach' ? (
            <>
              <input aria-label={t('portal.accountHolder')} placeholder={t('portal.accountHolder')} className="h-10 w-full rounded-md border border-[#cccccc] px-3" value={fields.holder || ''} onChange={(event) => set('holder', event.target.value)} />
              <label className="block text-sm">
                {t('portal.accountType')}
                <select className="mt-1 h-10 w-full rounded-md border border-[#cccccc] px-3" value={fields.type || 'checking'} onChange={(event) => set('type', event.target.value)}>
                  <option value="checking">{t('portal.businessChecking')}</option>
                  <option value="savings">{t('portal.businessSavings')}</option>
                </select>
              </label>
              <input aria-label={t('portal.routingNumber')} placeholder={t('portal.routingNumber')} className="h-10 w-full rounded-md border border-[#cccccc] px-3" value={fields.routing || ''} onChange={(event) => set('routing', event.target.value)} />
              <input aria-label={t('portal.accountNumber')} placeholder={t('portal.accountNumber')} className="h-10 w-full rounded-md border border-[#cccccc] px-3" value={fields.account || ''} onChange={(event) => set('account', event.target.value)} />
            </>
          ) : (
            <>
              <input aria-label={t('portal.nameOnCard')} placeholder={t('portal.nameOnCard')} className="h-10 w-full rounded-md border border-[#cccccc] px-3" value={fields.cardName || ''} onChange={(event) => set('cardName', event.target.value)} />
              <input aria-label={t('portal.cardNumber')} placeholder={t('portal.cardNumber')} className="h-10 w-full rounded-md border border-[#cccccc] px-3" value={fields.cardNumber || ''} onChange={(event) => set('cardNumber', event.target.value)} />
              <div className="flex gap-2">
                <input aria-label={t('portal.expDate')} placeholder={t('portal.expDate')} className="h-10 flex-1 rounded-md border border-[#cccccc] px-3" value={fields.cardExp || ''} onChange={(event) => set('cardExp', event.target.value)} />
                <input aria-label={t('portal.ccv')} placeholder={t('portal.ccv')} className="h-10 w-24 rounded-md border border-[#cccccc] px-3" value={fields.cardCvv || ''} onChange={(event) => set('cardCvv', event.target.value)} />
              </div>
              <input aria-label={t('portal.billingAddress')} placeholder={t('portal.billingAddress')} className="h-10 w-full rounded-md border border-[#cccccc] px-3" value={fields.addr || ''} onChange={(event) => set('addr', event.target.value)} />
              <div className="flex gap-2">
                <input aria-label={t('portal.city')} placeholder={t('portal.city')} className="h-10 flex-1 rounded-md border border-[#cccccc] px-3" value={fields.city || ''} onChange={(event) => set('city', event.target.value)} />
                <input aria-label={t('portal.state')} placeholder={t('portal.state')} className="h-10 w-20 rounded-md border border-[#cccccc] px-3" value={fields.state || ''} onChange={(event) => set('state', event.target.value)} />
                <input aria-label={t('portal.zip')} placeholder={t('portal.zip')} className="h-10 w-24 rounded-md border border-[#cccccc] px-3" value={fields.zip || ''} onChange={(event) => set('zip', event.target.value)} />
              </div>
            </>
          )}
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={makeDefault} onChange={() => setMakeDefault((value) => !value)} />
            {t('portal.makeDefault')}
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={autopay} onChange={() => setAutopay((value) => !value)} />
            {t('portal.useForAutopay')}
          </label>
          <div className="flex justify-end gap-2">
            <button type="button" className="h-10 px-4 text-sm" onClick={() => setOpen(false)}>
              {t('portal.cancel')}
            </button>
            <button type="submit" disabled={!ready} className="h-10 rounded-md bg-[#007fab] px-4 text-sm text-white disabled:bg-[#cccccc]">
              {t('portal.add')}
            </button>
          </div>
        </form>
      )}
    </section>
  );
};

export default AddPaymentMethod;
