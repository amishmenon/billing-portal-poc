import { t } from 'src/locales';
import type { Invoice, InvoiceSortKey, SortDirection } from 'src/types/billing';
import SelectAll from 'src/app/views/OpenInvoices/components/SelectAll';
import SortableHeader from 'src/app/views/OpenInvoices/components/SortableHeader';
import { formatDate, formatMoney } from 'src/app/views/OpenInvoices/lib/format';

type InvoiceResultsProps = {
  isLoading: boolean;
  isError: boolean;
  items: Invoice[];
  currency: string;
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  sortKey: InvoiceSortKey;
  sortDirection: SortDirection;
  selected: Record<string, number>;
  allVisibleSelected: boolean;
  someVisibleSelected: boolean;
  onRetry: () => void;
  onSort: (sortKey: InvoiceSortKey) => void;
  onToggleInvoice: (invoice: Invoice, checked: boolean) => void;
  onSelectVisible: (checked: boolean) => void;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: string) => void;
};

const InvoiceResults = ({
  isLoading,
  isError,
  items,
  currency,
  totalCount,
  page,
  pageSize,
  totalPages,
  sortKey,
  sortDirection,
  selected,
  allVisibleSelected,
  someVisibleSelected,
  onRetry,
  onSort,
  onToggleInvoice,
  onSelectVisible,
  onPageChange,
  onPageSizeChange
}: InvoiceResultsProps) => (
  <section className="invoice-results" aria-label={t('invoices.resultsLabel')}>
    {isLoading ? (
      <div className="state-panel" role="status">
        <div className="spinner" aria-hidden="true" />
        <h2>{t('invoices.loadingTitle')}</h2>
        <p>{t('invoices.loadingBody')}</p>
      </div>
    ) : isError ? (
      <div className="state-panel state-panel--error" role="alert">
        <h2>{t('invoices.errorTitle')}</h2>
        <p>{t('invoices.errorBody')}</p>
        <button className="button" type="button" onClick={onRetry}>
          {t('invoices.retry')}
        </button>
      </div>
    ) : !items.length ? (
      <div className="state-panel">
        <h2>{t('invoices.emptyTitle')}</h2>
        <p>{t('invoices.emptyBody')}</p>
      </div>
    ) : (
      <>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th className="select-column" scope="col">
                  <SelectAll
                    checked={allVisibleSelected}
                    indeterminate={someVisibleSelected && !allVisibleSelected}
                    onChange={onSelectVisible}
                  />
                </th>
                <SortableHeader
                  label={t('invoices.columns.invoice')}
                  sortKey="invoiceNumber"
                  activeKey={sortKey}
                  direction={sortDirection}
                  onSort={onSort}
                />
                <SortableHeader
                  label={t('invoices.columns.invoiceDate')}
                  sortKey="invoiceDate"
                  activeKey={sortKey}
                  direction={sortDirection}
                  onSort={onSort}
                />
                <SortableHeader
                  label={t('invoices.columns.dueDate')}
                  sortKey="dueDate"
                  activeKey={sortKey}
                  direction={sortDirection}
                  onSort={onSort}
                />
                <SortableHeader
                  label={t('invoices.columns.poNumber')}
                  sortKey="poNumber"
                  activeKey={sortKey}
                  direction={sortDirection}
                  onSort={onSort}
                />
                <SortableHeader
                  label={t('invoices.columns.salesOrder')}
                  sortKey="salesOrder"
                  activeKey={sortKey}
                  direction={sortDirection}
                  onSort={onSort}
                />
                <SortableHeader
                  label={t('invoices.columns.job')}
                  sortKey="job"
                  activeKey={sortKey}
                  direction={sortDirection}
                  onSort={onSort}
                />
                <SortableHeader
                  label={t('invoices.columns.shipTo')}
                  sortKey="shipTo"
                  activeKey={sortKey}
                  direction={sortDirection}
                  onSort={onSort}
                />
                <SortableHeader
                  label={t('invoices.columns.branch')}
                  sortKey="branch"
                  activeKey={sortKey}
                  direction={sortDirection}
                  onSort={onSort}
                />
                <SortableHeader
                  label={t('invoices.columns.amount')}
                  sortKey="amountMinor"
                  activeKey={sortKey}
                  direction={sortDirection}
                  onSort={onSort}
                  numeric
                />
                <SortableHeader
                  label={t('invoices.columns.balance')}
                  sortKey="balanceMinor"
                  activeKey={sortKey}
                  direction={sortDirection}
                  onSort={onSort}
                  numeric
                />
                <SortableHeader
                  label={t('invoices.columns.status')}
                  sortKey="status"
                  activeKey={sortKey}
                  direction={sortDirection}
                  onSort={onSort}
                />
                <SortableHeader
                  label={t('invoices.columns.aging')}
                  sortKey="aging"
                  activeKey={sortKey}
                  direction={sortDirection}
                  onSort={onSort}
                />
              </tr>
            </thead>
            <tbody>
              {items.map((invoice) => (
                <tr key={invoice.id}>
                  <td className="select-column">
                    <input
                      type="checkbox"
                      checked={invoice.id in selected}
                      onChange={(event) => onToggleInvoice(invoice, event.target.checked)}
                      aria-label={t('invoices.selectInvoice', {
                        invoiceNumber: invoice.invoiceNumber
                      })}
                    />
                  </td>
                  <th scope="row">{invoice.invoiceNumber}</th>
                  <td>{formatDate(invoice.invoiceDate)}</td>
                  <td>{formatDate(invoice.dueDate)}</td>
                  <td>{invoice.poNumber}</td>
                  <td>{invoice.salesOrder}</td>
                  <td>{invoice.job}</td>
                  <td>{invoice.shipTo}</td>
                  <td>{invoice.branch}</td>
                  <td className="numeric">{formatMoney(invoice.amountMinor, currency)}</td>
                  <td className="numeric">
                    <strong>{formatMoney(invoice.balanceMinor, currency)}</strong>
                  </td>
                  <td>
                    <span className={`status status--${invoice.status.toLowerCase()}`}>
                      {t(`invoices.statusLabels.${invoice.status}`)}
                    </span>
                  </td>
                  <td>{t(`invoices.agingLabels.${invoice.aging}`)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="pagination">
          <p>
            {t('invoices.showing', {
              from: (page - 1) * pageSize + 1,
              to: Math.min(page * pageSize, totalCount),
              total: totalCount
            })}
          </p>
          <label className="page-size">
            {t('invoices.rowsPerPage')}
            <select value={pageSize} onChange={(event) => onPageSizeChange(event.target.value)}>
              {[5, 10, 20].map((size) => (
                <option key={size}>{size}</option>
              ))}
            </select>
          </label>
          <button className="button button--secondary" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
            {t('invoices.previous')}
          </button>
          <span>{t('invoices.pageOf', { page, pages: totalPages })}</span>
          <button
            className="button button--secondary"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
          >
            {t('invoices.next')}
          </button>
        </div>
      </>
    )}
  </section>
);

export default InvoiceResults;
