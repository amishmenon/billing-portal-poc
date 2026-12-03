import { useState } from 'react';

import Modal from 'src/components/Modal';
import { t } from 'src/locales';

const reasons = ['pricing', 'shortShipment', 'damaged', 'duplicate', 'taxExempt', 'wrongJob'] as const;

type DisputeDialogProps = {
  invoiceId: string;
  onClose: () => void;
  onSubmit: () => void;
};

const DisputeDialog = ({ invoiceId, onClose, onSubmit }: DisputeDialogProps) => {
  const [reason, setReason] = useState('');
  const [details, setDetails] = useState('');
  const [files, setFiles] = useState<string[]>([]);

  return (
    <Modal open title={`${t('portal.dispute')} ${invoiceId}`} onClose={onClose}>
      <label className="block text-sm">
        {t('portal.reasonRequired')}
        <select className="mt-1 h-10 w-full rounded-md border border-[#cccccc] px-3" value={reason} onChange={(event) => setReason(event.target.value)}>
          <option value="">{t('portal.selectReason')}</option>
          {reasons.map((key) => (
            <option key={key} value={key}>
              {t(`portal.${key}`)}
            </option>
          ))}
        </select>
      </label>
      <label className="mt-3 block text-sm">
        {t('portal.details')}
        <textarea className="mt-1 h-20 w-full rounded-md border border-[#cccccc] p-2" value={details} onChange={(event) => setDetails(event.target.value)} />
      </label>
      <label className="mt-3 block rounded-md border border-dashed border-[#cccccc] p-4 text-sm">
        {t('portal.supportingDocuments')}
        <span className="mt-1 block text-[#525252]">
          {t('portal.dragFiles')} {t('portal.browse')}
        </span>
        <input
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          multiple
          className="mt-2 block text-xs"
          onChange={(event) => setFiles(Array.from(event.target.files || []).map((file) => file.name))}
        />
        <span className="mt-1 block text-xs text-[#767676]">{t('portal.fileHint')}</span>
        {files.length > 0 && <span className="mt-1 block text-xs">{files.join(', ')}</span>}
      </label>
      <p className="mt-3 text-sm text-[#525252]">{t('portal.movesToDisputed')}</p>
      <div className="mt-4 flex justify-end gap-2">
        <button type="button" className="h-10 px-4 text-sm" onClick={onClose}>
          {t('portal.cancel')}
        </button>
        <button
          type="button"
          disabled={!reason}
          className="h-10 rounded-md bg-[#007fab] px-4 text-sm text-white disabled:cursor-not-allowed disabled:bg-[#cccccc]"
          onClick={onSubmit}
        >
          {t('portal.submitDispute')}
        </button>
      </div>
    </Modal>
  );
};

export default DisputeDialog;
