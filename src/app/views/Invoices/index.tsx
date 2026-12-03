import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import { ARCHIVED_INVOICES, INVOICES } from 'src/api/mock/portalFixture';
import { bucketOf, money, parseMoney } from 'src/app/portal/money';
import { usePortalSession } from 'src/app/portal/PortalSession';
import DisputeDialog from 'src/app/views/Invoices/components/DisputeDialog';
import InvoiceFilters from 'src/app/views/Invoices/components/InvoiceFilters';
import InvoiceTable from 'src/app/views/Invoices/components/InvoiceTable';
import InvoiceToolbar from 'src/app/views/Invoices/components/InvoiceToolbar';
import SelectionBar from 'src/app/views/Invoices/components/SelectionBar';
import Modal from 'src/components/Modal';
import { t } from 'src/locales';

const toIso = (value: string) => {
  const [month, day, year] = value.split('/');
  return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
};

const InvoicesPage = () => {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const session = usePortalSession();
  const aging = params.get('aging') || '';
  const [search, setSearch] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [amountMin, setAmountMin] = useState('');
  const [amountMax, setAmountMax] = useState('');
  const [branch, setBranch] = useState(t('portal.allBranches'));
  const [status, setStatus] = useState('All open');
  const [archive, setArchive] = useState(false);
  const [grouped, setGrouped] = useState(false);
  const [page, setPage] = useState(1);
  const [noteOpen, setNoteOpen] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [disputeId, setDisputeId] = useState<string | null>(null);
  const [adjustOpen, setAdjustOpen] = useState(false);
  const [reasons, setReasons] = useState<Record<string, string>>({});

  const rows = useMemo(() => {
    const source = archive ? ARCHIVED_INVOICES : INVOICES;
    const query = search.trim().toLowerCase();
    const min = amountMin ? parseMoney(amountMin) : null;
    const max = amountMax ? parseMoney(amountMax) : null;
    return source
      .filter((invoice) => {
        const displayStatus = session.disputed[invoice.id] ? 'Disputed' : invoice.status;
        const haystack = `${invoice.id} ${invoice.po} ${invoice.job} ${invoice.so}`.toLowerCase();
        if (query && !haystack.includes(query)) return false;
        if (aging && bucketOf(invoice.due) !== aging) return false;
        if (min !== null && invoice.amount < min) return false;
        if (max !== null && invoice.amount > max) return false;
        if (startDate && toIso(invoice.date) < startDate) return false;
        if (endDate && toIso(invoice.date) > endDate) return false;
        if (branch !== t('portal.allBranches') && !invoice.shipAddr.toLowerCase().includes(branch.split(',')[0].toLowerCase())) return false;
        if (!archive) {
          if (status === 'All open' && (displayStatus === 'Closed' || displayStatus === 'Paid')) return false;
          if (status === 'Current' && bucketOf(invoice.due) !== 'Current') return false;
          if (status === 'No print' && !invoice.noPrint) return false;
          if (status !== 'All open' && status !== 'Current' && status !== 'No print' && displayStatus !== status) return false;
        }
        return true;
      })
      .map((invoice) => ({
        ...invoice,
        displayStatus: session.disputed[invoice.id] ? 'Disputed' : invoice.status,
        notes: session.notesFor(invoice.id)
      }));
  }, [aging, amountMax, amountMin, archive, branch, endDate, search, session, startDate, status]);

  const selectedIds = Object.keys(session.selection);
  const total = selectedIds.reduce((sum, id) => sum + parseMoney(session.selection[id]), 0);
  const adjustments = selectedIds
    .map((id) => INVOICES.find((invoice) => invoice.id === id))
    .filter((invoice): invoice is NonNullable<typeof invoice> => !!invoice && Math.abs(parseMoney(session.selection[invoice.id]) - invoice.balance) > 0.005);

  const continuePay = () => {
    if (!selectedIds.length) return;
    if (adjustments.length) setAdjustOpen(true);
    else navigate('/payment/review');
  };

  return (
    <div>
      <InvoiceFilters
        search={search}
        startDate={startDate}
        endDate={endDate}
        amountMin={amountMin}
        amountMax={amountMax}
        branch={branch}
        status={status}
        onSearch={(value) => { setSearch(value); setPage(1); }}
        onStartDate={setStartDate}
        onEndDate={setEndDate}
        onAmountMin={setAmountMin}
        onAmountMax={setAmountMax}
        onBranch={setBranch}
        onStatus={setStatus}
        onReset={() => {
          setSearch('');
          setStartDate('');
          setEndDate('');
          setAmountMin('');
          setAmountMax('');
          setBranch(t('portal.allBranches'));
          setStatus('All open');
          setParams({});
        }}
      />
      <InvoiceToolbar
        archive={archive}
        onToggleArchive={() => { setArchive((value) => !value); setPage(1); }}
        total={money(rows.reduce((sum, row) => sum + row.balance, 0))}
        grouped={grouped}
        onToggleGroup={() => setGrouped((value) => !value)}
        rows={[['Invoice', 'Status', 'Job', 'PO', 'Amount', 'Balance'], ...rows.map((row) => [row.id, row.displayStatus, row.jobLabel, row.po, String(row.amount), String(row.balance)])]}
      />
      <InvoiceTable
        rows={rows}
        grouped={grouped}
        page={page}
        pageSize={10}
        onPage={setPage}
        selection={session.selection}
        onToggle={session.toggleInvoice}
        onToggleAll={(selected) => session.selectMany(rows.filter((row) => row.displayStatus !== 'Closed').map((row) => ({ id: row.id, balance: row.balance })), selected)}
        onPayAmount={session.setPayAmount}
        noteOpen={noteOpen}
        noteDraft={noteDraft}
        onNoteDraft={setNoteDraft}
        onToggleNote={(id) => { setNoteOpen((current) => (current === id ? null : id)); setNoteDraft(''); }}
        onSaveNote={(id) => {
          if (noteDraft.trim()) session.addNote(id, noteDraft.trim());
          setNoteDraft('');
          setNoteOpen(null);
        }}
        onDispute={setDisputeId}
      />
      <SelectionBar
        count={selectedIds.length}
        total={total}
        onPayStatement={() => {
          session.selectMany(INVOICES.filter((invoice) => invoice.status !== 'Closed').map((invoice) => ({ id: invoice.id, balance: invoice.balance })), true);
          navigate('/payment/review');
        }}
        onContinue={continuePay}
      />
      {disputeId && (
        <DisputeDialog
          invoiceId={disputeId}
          onClose={() => setDisputeId(null)}
          onSubmit={() => {
            session.markDisputed(disputeId);
            setDisputeId(null);
          }}
        />
      )}
      <Modal open={adjustOpen} title={t('portal.selectAdjustment')} onClose={() => setAdjustOpen(false)}>
        {adjustments.map((invoice) => (
          <label key={invoice.id} className="mb-3 block text-sm">
            {t('portal.paying')} {invoice.id}
            <select className="mt-1 h-10 w-full rounded-md border border-[#cccccc] px-3" value={reasons[invoice.id] || ''} onChange={(event) => setReasons((current) => ({ ...current, [invoice.id]: event.target.value }))}>
              <option value="">{t('portal.selectReason')}</option>
              <option value="freight">{t('portal.freight')}</option>
              <option value="tax">{t('portal.tax')}</option>
            </select>
          </label>
        ))}
        <button
          type="button"
          className="mt-2 h-10 rounded-md bg-[#007fab] px-4 text-sm text-white disabled:bg-[#cccccc]"
          disabled={adjustments.some((invoice) => !reasons[invoice.id])}
          onClick={() => { setAdjustOpen(false); navigate('/payment/review'); }}
        >
          {t('portal.continue')}
        </button>
      </Modal>
    </div>
  );
};

export default InvoicesPage;
