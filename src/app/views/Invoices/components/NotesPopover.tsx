import type { InvoiceNote } from 'src/api/mock/portalFixture';
import { t } from 'src/locales';

type NotesPopoverProps = {
  notes: InvoiceNote[];
  draft: string;
  onDraft: (value: string) => void;
  onSave: () => void;
  onClose: () => void;
};

const NotesPopover = ({ notes, draft, onDraft, onSave, onClose }: NotesPopoverProps) => (
  <div className="absolute right-0 z-20 mt-2 w-72 rounded-md border border-[#cccccc] bg-white p-3 text-left shadow-lg">
    {notes.length === 0 && <p className="text-xs text-[#525252]">{t('portal.noNotesYet')}</p>}
    <ul className="space-y-2">
      {notes.map((note) => (
        <li key={`${note.date}-${note.text}`}>
          <p className="text-xs font-bold">
            {note.author} · {note.date}
          </p>
          <p className="text-xs text-[#525252]">{note.text}</p>
        </li>
      ))}
    </ul>
    <label className="mt-3 block text-xs">
      {t('portal.addNote')}
      <textarea value={draft} className="mt-1 h-16 w-full rounded-md border border-[#cccccc] p-2 text-sm" onChange={(event) => onDraft(event.target.value)} />
    </label>
    <div className="mt-2 flex justify-end gap-2">
      <button type="button" className="text-xs text-[#525252]" onClick={onClose}>
        {t('portal.cancel')}
      </button>
      <button type="button" className="h-8 rounded-md bg-[#007fab] px-3 text-xs text-white" onClick={onSave}>
        {t('portal.saveNote')}
      </button>
    </div>
  </div>
);

export default NotesPopover;
