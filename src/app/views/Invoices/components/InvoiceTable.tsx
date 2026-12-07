import { Link } from 'react-router-dom';

import type { InvoiceNote, PortalInvoice } from 'src/api/mock/portalFixture';
import { downloadCsv, mailAbout, money, parseMoney } from 'src/app/portal/money';
import NotesPopover from 'src/app/views/Invoices/components/NotesPopover';
import StatusBadge from 'src/components/StatusBadge';
import { t } from 'src/locales';

export type InvoiceRow = PortalInvoice & { displayStatus: string; notes: InvoiceNote[] };

type InvoiceTableProps = {
  rows: InvoiceRow[];
  grouped: boolean;
  page: number;
  pageSize: number;
  onPage: (page: number) => void;
  selection: Record<string, string>;
  onToggle: (id: string, balance: number) => void;
  onToggleAll: (selected: boolean) => void;
  onPayAmount: (id: string, value: string) => void;
  noteOpen: string | null;
  noteDraft: string;
  onNoteDraft: (value: string) => void;
  onToggleNote: (id: string) => void;
  onSaveNote: (id: string) => void;
  onDispute: (id: string) => void;
};

const InvoiceTable = ({
  rows,
  grouped,
  page,
  pageSize,
  onPage,
  selection,
  onToggle,
  onToggleAll,
  onPayAmount,
  noteOpen,
  noteDraft,
  onNoteDraft,
  onToggleNote,
  onSaveNote,
  onDispute
}: InvoiceTableProps) => {
  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  const current = Math.min(page, pageCount);
  const visible = rows.slice((current - 1) * pageSize, current * pageSize);
  const selectable = visible.filter((row) => row.displayStatus !== 'Closed');
  const allChecked = selectable.length > 0 && selectable.every((row) => row.id in selection);

  const body = grouped
    ? Object.entries(
        visible.reduce<Record<string, InvoiceRow[]>>((groups, row) => {
          groups[row.jobLabel] = groups[row.jobLabel] || [];
          groups[row.jobLabel].push(row);
          return groups;
        }, {})
      )
    : [['', visible] as [string, InvoiceRow[]]];

  return (
    <section className="mt-4 overflow-hidden rounded-md border border-[#cccccc] bg-white">
      <p className="px-4 py-3 text-sm text-[#525252]">
        {t('portal.showingInvoices', {
          from: rows.length ? (current - 1) * pageSize + 1 : 0,
          to: Math.min(current * pageSize, rows.length),
          total: rows.length
        })}
      </p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs">
              <th className="border-b border-[#cccccc] px-4 py-3">
                <input type="checkbox" aria-label={t('portal.selectAll')} checked={allChecked} onChange={() => onToggleAll(!allChecked)} />
              </th>
              {[t('portal.invoice'), t('portal.status'), t('portal.jobNumber'), t('portal.poNumber'), t('portal.billingDate'), t('portal.dueDate')].map((label) => (
                <th key={label} className="border-b border-[#cccccc] px-3 py-3">{label}</th>
              ))}
              <th className="border-b border-[#cccccc] px-3 py-3 text-right">{t('portal.invoiceAmount')}</th>
              <th className="border-b border-[#cccccc] px-3 py-3 text-right">{t('portal.openBalance')}</th>
              <th className="border-b border-[#cccccc] px-3 py-3 text-right">{t('portal.payAmount')}</th>
              <th className="border-b border-[#cccccc] px-3 py-3">{t('portal.notes')}</th>
              <th className="border-b border-[#cccccc] px-3 py-3">{t('portal.documents')}</th>
            </tr>
          </thead>
          <tbody>
            {body.flatMap(([group, list]) => [
              group ? (
                <tr key={`group-${group}`} className="bg-[#f2f5f7]">
                  <td colSpan={12} className="px-4 py-2 text-sm font-bold">
                    {group} · {list.length} {list.length === 1 ? t('portal.invoiceWord') : t('portal.invoicesWord')}
                  </td>
                </tr>
              ) : null,
              ...list.map((row) => {
                const selected = row.id in selection;
                const pay = selected ? parseMoney(selection[row.id]) : row.balance;
                const closed = row.displayStatus === 'Closed';
                return (
                  <tr key={row.id}>
                    <td className="border-b border-[#cccccc] px-4 py-3">
                      <input
                        type="checkbox"
                        aria-label={t('portal.selectInvoice', { id: row.id })}
                        disabled={closed}
                        checked={selected}
                        onChange={() => onToggle(row.id, row.balance)}
                      />
                    </td>
                    <td className="border-b border-[#cccccc] px-3 py-3">
                      <Link to={`/invoices/${row.id}`} className="text-[#007fab]">{row.id}</Link>
                    </td>
                    <td className="border-b border-[#cccccc] px-3 py-3"><StatusBadge status={row.displayStatus} /></td>
                    <td className="border-b border-[#cccccc] px-3 py-3 text-[#525252]">{row.jobLabel}</td>
                    <td className="border-b border-[#cccccc] px-3 py-3 text-[#525252]">{row.po}</td>
                    <td className="border-b border-[#cccccc] px-3 py-3 text-[#525252]">{row.date}</td>
                    <td className="border-b border-[#cccccc] px-3 py-3 text-[#525252]">{row.due}</td>
                    <td className="border-b border-[#cccccc] px-3 py-3 text-right">{money(row.amount)}</td>
                    <td className="border-b border-[#cccccc] px-3 py-3 text-right">
                      {money(row.balance)}
                      {row.balance > 0 && row.balance < row.amount && (
                        <span className="block text-xs text-[#767676]">{t('portal.appliedLine', { amount: money(row.amount - row.balance) })}</span>
                      )}
                    </td>
                    <td className="border-b border-[#cccccc] px-3 py-3 text-right">
                      <input
                        aria-label={t('portal.payAmount')}
                        disabled={closed || !selected}
                        value={selected ? selection[row.id] : closed ? '—' : row.balance.toFixed(2)}
                        className="h-9 w-28 rounded-md border border-[#cccccc] px-2 text-right disabled:bg-[#fafafa]"
                        onChange={(event) => onPayAmount(row.id, event.target.value)}
                      />
                      {selected && pay > 0 && pay < row.balance && <span className="block text-xs text-[#854d0e]">{t('portal.partialPayment')}</span>}
                      {selected && pay > row.balance + 0.005 && <span className="block text-xs text-[#b91c1c]">{t('portal.overpayment')}</span>}
                    </td>
                    <td className="relative border-b border-[#cccccc] px-3 py-3">
                      <button type="button" className="rounded border border-[#cccccc] px-2 py-1 text-xs" onClick={() => onToggleNote(row.id)}>
                        {row.notes.length === 0 ? t('portal.addNote') : row.notes.length === 1 ? t('portal.oneNote') : t('portal.manyNotes', { count: row.notes.length })}
                      </button>
                      {noteOpen === row.id && (
                        <NotesPopover notes={row.notes} draft={noteDraft} onDraft={onNoteDraft} onSave={() => onSaveNote(row.id)} onClose={() => onToggleNote(row.id)} />
                      )}
                    </td>
                    <td className="border-b border-[#cccccc] px-3 py-3">
                      <div className="flex flex-wrap gap-1">
                        <button type="button" className="text-xs text-[#007fab]" onClick={() => (row.noPrint ? mailAbout(`${t('portal.requestPdf')} ${row.id}`) : downloadCsv(`${row.id}.csv`, [['Invoice', row.id]]))}>
                          {row.noPrint ? t('portal.requestPdf') : t('portal.pdf')}
                        </button>
                        <button type="button" className="text-xs text-[#007fab]" onClick={() => (row.pod ? downloadCsv(`${row.id}-pod.csv`, [['POD', row.id]]) : mailAbout(`${t('portal.requestPod')} ${row.id}`))}>
                          {row.pod ? t('portal.pod') : t('portal.requestPod')}
                        </button>
                        {!closed && (
                          <button type="button" className="text-xs text-[#b91c1c]" onClick={() => onDispute(row.id)}>
                            {t('portal.dispute')}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            ])}
          </tbody>
        </table>
      </div>
      {rows.length === 0 && <p className="px-4 py-8 text-sm text-[#525252]">{t('portal.emptyInvoices')}</p>}
      <div className="flex items-center justify-end gap-2 px-4 py-3">
        <button type="button" className="h-8 rounded-md border border-[#cccccc] px-3 text-xs" disabled={current <= 1} onClick={() => onPage(current - 1)}>
          {t('portal.previous')}
        </button>
        <span className="text-xs">{t('portal.pageOf', { page: current, pages: pageCount })}</span>
        <button type="button" className="h-8 rounded-md border border-[#cccccc] px-3 text-xs" disabled={current >= pageCount} onClick={() => onPage(current + 1)}>
          {t('portal.next')}
        </button>
      </div>
    </section>
  );
};

export default InvoiceTable;
