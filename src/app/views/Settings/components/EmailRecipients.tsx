import { useMemo, useState } from 'react';

import { DELIVERY_AUDIT, RECIPIENTS } from 'src/api/mock/portalFixture';
import Modal from 'src/components/Modal';
import StatusBadge from 'src/components/StatusBadge';
import { t } from 'src/locales';

type Recipient = { email: string; name: string; receives: string; branch: string };
type SortKey = 'email' | 'receives' | 'branch';

const empty = { email: '', name: '', receives: '', branch: 'All branches' };

const SortMark = ({ active, direction }: { active: boolean; direction: 'asc' | 'desc' }) => (
  <svg width="6" height="10" viewBox="0 0 6 10" aria-hidden="true" className="shrink-0">
    <path d="M3 0 6 3.75H0z" fill={active && direction === 'asc' ? '#007fab' : '#cccccc'} />
    <path d="M3 10 0 6.25h6z" fill={active && direction === 'desc' ? '#007fab' : '#cccccc'} />
  </svg>
);

const EmailRecipients = () => {
  const [rows, setRows] = useState<Recipient[]>(RECIPIENTS);
  const [draft, setDraft] = useState<Recipient | null>(null);
  const [editing, setEditing] = useState<number | null>(null);
  const [audit, setAudit] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>('email');
  const [direction, setDirection] = useState<'asc' | 'desc'>('asc');

  const sorted = useMemo(() => {
    const copy = [...rows];
    copy.sort((left, right) => left[sortKey].localeCompare(right[sortKey]));
    return direction === 'asc' ? copy : copy.reverse();
  }, [direction, rows, sortKey]);

  const sortBy = (key: SortKey) => {
    if (sortKey === key) setDirection((current) => (current === 'asc' ? 'desc' : 'asc'));
    else {
      setSortKey(key);
      setDirection('asc');
    }
  };

  const save = () => {
    if (!draft?.email.trim()) return;
    setRows((current) => {
      if (editing === null) return [...current, draft];
      return current.map((row, index) => (index === editing ? draft : row));
    });
    setDraft(null);
    setEditing(null);
  };

  const columns: [SortKey, string][] = [
    ['email', t('portal.emailAddress')],
    ['receives', t('portal.receives')],
    ['branch', t('portal.branch')]
  ];

  return (
    <section id="settings-recipients" aria-labelledby="settings-recipients-title" className="overflow-hidden rounded-md border border-[#cccccc] bg-white">
      <div className="flex items-center gap-4 border-b border-[#cccccc] px-8 py-4">
        <div>
          <h2 id="settings-recipients-title" className="text-base font-bold leading-5 text-[#222222]">
            {t('portal.emailRecipients')}
          </h2>
          <p className="mt-1 text-xs leading-4 text-[#525252]">{t('portal.recipientsHelp')}</p>
        </div>
        <button
          type="button"
          className="ml-auto inline-flex h-8 items-center rounded-md border border-[#cccccc] bg-white px-3 text-xs text-[#222222] hover:bg-[#e5eaee]"
          onClick={() => {
            setDraft(empty);
            setEditing(null);
          }}
        >
          {t('portal.addRecipient')}
        </button>
      </div>
      <table className="w-full border-collapse">
        <thead>
          <tr>
            {columns.map(([key, label]) => (
              <th key={key} scope="col" aria-sort={sortKey === key ? (direction === 'asc' ? 'ascending' : 'descending') : 'none'} className="px-3 py-4 text-left first:pl-8">
                <button type="button" className="inline-flex items-center gap-2 text-xs font-bold leading-4 text-[#222222]" onClick={() => sortBy(key)}>
                  <span>{label}</span>
                  <SortMark active={sortKey === key} direction={direction} />
                </button>
              </th>
            ))}
            <th scope="col" className="px-8 py-4" />
          </tr>
        </thead>
        <tbody>
          {sorted.map((row) => {
            const index = rows.indexOf(row);
            return (
              <tr key={`${row.email}-${index}`}>
                <td className="border-b border-[#cccccc] py-4 pl-8 pr-3 text-sm leading-5 text-[#222222]">
                  {row.email}
                  <span className="mt-0.5 block text-xs leading-4 text-[#525252]">{row.name}</span>
                </td>
                <td className="border-b border-[#cccccc] px-3 py-4 text-sm leading-5 text-[#525252]">{row.receives}</td>
                <td className="border-b border-[#cccccc] px-3 py-4 text-sm leading-5 text-[#525252]">{row.branch}</td>
                <td className="border-b border-[#cccccc] px-8 py-4">
                  <div className="flex gap-4 text-xs leading-4">
                    <button
                      type="button"
                      className="text-[#007fab] hover:underline"
                      onClick={() => {
                        setDraft(row);
                        setEditing(index);
                      }}
                    >
                      {t('portal.edit')}
                    </button>
                    <button
                      type="button"
                      className="text-[#007fab] hover:underline"
                      onClick={() => setRows((current) => current.filter((_, item) => item !== index))}
                    >
                      {t('portal.remove')}
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className="bg-[#f2f5f7] px-8 py-3 text-xs leading-4 text-[#525252]">
        {t('portal.bouncedNote')}{' '}
        <button type="button" className="text-[#007fab] hover:underline" onClick={() => setAudit(true)}>
          {t('portal.seeDeliveryAudit')}
        </button>
      </div>
      <Modal open={!!draft} title={editing === null ? t('portal.addRecipient') : t('portal.edit')} onClose={() => setDraft(null)}>
        {draft && (
          <form
            className="grid gap-3"
            onSubmit={(event) => {
              event.preventDefault();
              save();
            }}
          >
            <input aria-label={t('portal.emailAddress')} className="h-9 rounded-md border border-[#cccccc] px-3 text-sm" value={draft.email} onChange={(event) => setDraft({ ...draft, email: event.target.value })} />
            <input aria-label={t('portal.name')} className="h-9 rounded-md border border-[#cccccc] px-3 text-sm" value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} />
            <input aria-label={t('portal.receives')} className="h-9 rounded-md border border-[#cccccc] px-3 text-sm" value={draft.receives} onChange={(event) => setDraft({ ...draft, receives: event.target.value })} />
            <input aria-label={t('portal.branch')} className="h-9 rounded-md border border-[#cccccc] px-3 text-sm" value={draft.branch} onChange={(event) => setDraft({ ...draft, branch: event.target.value })} />
            <div className="flex justify-end gap-2">
              <button type="button" className="h-9 px-4 text-sm" onClick={() => setDraft(null)}>
                {t('portal.cancel')}
              </button>
              <button type="submit" className="h-9 rounded-md bg-[#007fab] px-4 text-sm text-white">
                {t('portal.save')}
              </button>
            </div>
          </form>
        )}
      </Modal>
      <Modal open={audit} title={t('portal.deliveryAudit')} onClose={() => setAudit(false)}>
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs">
              {[t('portal.emailAddress'), t('portal.recipientType'), t('portal.sent'), t('portal.status')].map((label) => (
                <th key={label} className="border-b border-[#cccccc] py-3 pr-3 font-bold text-[#222222]">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DELIVERY_AUDIT.map((row) => (
              <tr key={row[0]}>
                <td className="border-b border-[#cccccc] py-3 pr-3">{row[0]}</td>
                <td className="border-b border-[#cccccc] py-3 pr-3 text-[#525252]">{row[1]}</td>
                <td className="border-b border-[#cccccc] py-3 pr-3 text-[#525252]">{row[2]}</td>
                <td className="border-b border-[#cccccc] py-3">
                  <StatusBadge status={row[3]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Modal>
    </section>
  );
};

export default EmailRecipients;
