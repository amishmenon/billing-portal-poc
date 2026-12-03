import { useState } from 'react';

import { DOCUMENT_REQUESTS } from 'src/api/mock/portalFixture';
import { t } from 'src/locales';

const actions = ['request', 'request', 'request', 'upload', 'open'] as const;

const DocumentRequests = () => {
  const [done, setDone] = useState<Record<number, boolean>>({});
  return (
    <section id="settings-documents" aria-labelledby="settings-documents-title" className="rounded-md border border-[#cccccc] bg-white">
      <div className="border-b border-[#cccccc] px-8 py-4">
        <h2 id="settings-documents-title" className="text-base font-bold leading-5 text-[#222222]">
          {t('portal.documentsRequests')}
        </h2>
      </div>
      <div className="px-8 pb-2 pt-1">
        {DOCUMENT_REQUESTS.map((label, index) => (
          <div key={label} className={`flex items-center gap-4 py-4 ${index < DOCUMENT_REQUESTS.length - 1 ? 'border-b border-[#cccccc]' : ''}`}>
            <span className="min-w-0 flex-1 text-sm leading-5 text-[#222222]">{label}</span>
            <button
              type="button"
              className="inline-flex h-8 items-center rounded-md border border-[#cccccc] bg-white px-3 text-xs text-[#222222] hover:bg-[#e5eaee]"
              onClick={() => setDone((current) => ({ ...current, [index]: true }))}
            >
              {done[index] ? t('portal.requested') : t(`portal.${actions[index]}`)}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DocumentRequests;
