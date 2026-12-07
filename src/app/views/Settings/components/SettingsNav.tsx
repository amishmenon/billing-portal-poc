import { useEffect, useState } from 'react';

import { t } from 'src/locales';

const sections = [
  ['settings-account', 'portal.accountInformation'],
  ['settings-delivery', 'portal.invoiceDelivery'],
  ['settings-recipients', 'portal.emailRecipients'],
  ['settings-autopay', 'portal.autoPay'],
  ['settings-notifications', 'portal.notifications'],
  ['settings-documents', 'portal.documentsRequests']
] as const;

let spyLock = 0;

const SettingsNav = ({ active, onSelect }: { active: string; onSelect: (id: string) => void }) => (
  <nav aria-label={t('portal.settings')} className="w-[220px] shrink-0 self-start rounded-md border border-[#cccccc] bg-white p-2">
    <div className="flex flex-col gap-0.5">
      {sections.map(([id, label]) => {
        const selected = active === id;
        return (
          <button
            key={id}
            type="button"
            aria-current={selected ? 'location' : undefined}
            className={`flex min-h-10 items-center rounded-md px-3 py-2.5 text-left text-sm leading-5 ${
              selected ? 'bg-[#e5eaee] font-bold text-[#003057]' : 'font-normal text-[#222222] hover:bg-[#f2f5f7]'
            }`}
            onClick={() => onSelect(id)}
          >
            {t(label)}
          </button>
        );
      })}
    </div>
  </nav>
);

export const useSettingsSection = () => {
  const [active, setActive] = useState('settings-account');

  useEffect(() => {
    const box = document.getElementById('settings-scroll');
    if (!box) return;
    const onScroll = () => {
      if (Date.now() < spyLock) return;
      let current: string = sections[0][0];
      if (box.scrollTop + box.clientHeight >= box.scrollHeight - 4) current = sections[sections.length - 1][0];
      else {
        sections.forEach(([id]) => {
          const section = document.getElementById(id);
          if (section && section.offsetTop - box.scrollTop <= 24) current = id;
        });
      }
      setActive(current);
    };
    box.addEventListener('scroll', onScroll);
    return () => box.removeEventListener('scroll', onScroll);
  }, []);

  const select = (id: string) => {
    setActive(id);
    const box = document.getElementById('settings-scroll');
    const section = document.getElementById(id);
    if (!box || !section) return;
    spyLock = Date.now() + 800;
    box.scrollTo({ top: section.offsetTop, behavior: 'smooth' });
  };

  return [active, select] as const;
};

export default SettingsNav;
