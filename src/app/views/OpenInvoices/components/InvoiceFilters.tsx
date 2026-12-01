import { t } from 'src/locales';
import type { AgingCode, InvoiceStatusCode } from 'src/types/billing';
import { agingCodes, statusCodes } from 'src/app/views/OpenInvoices/lib/options';

type InvoiceFiltersProps = {
  search: string;
  startDate: string;
  endDate: string;
  branch: string;
  status: InvoiceStatusCode | '';
  aging: AgingCode | '';
  branches: string[];
  onChange: (updates: Record<string, string>) => void;
  onClear: () => void;
};

const InvoiceFilters = ({
  search,
  startDate,
  endDate,
  branch,
  status,
  aging,
  branches,
  onChange,
  onClear
}: InvoiceFiltersProps) => (
  <section className="filter-panel" aria-label={t('invoices.filtersLabel')}>
    <div className="filter-grid">
      <label className="field field--wide">
        <span>{t('invoices.search')}</span>
        <input
          type="search"
          value={search}
          placeholder={t('invoices.searchPlaceholder')}
          onChange={(event) => onChange({ search: event.target.value })}
        />
      </label>
      <label className="field">
        <span>{t('invoices.startDate')}</span>
        <input type="date" value={startDate} onChange={(event) => onChange({ startDate: event.target.value })} />
      </label>
      <label className="field">
        <span>{t('invoices.endDate')}</span>
        <input type="date" value={endDate} onChange={(event) => onChange({ endDate: event.target.value })} />
      </label>
      <label className="field">
        <span>{t('invoices.branch')}</span>
        <select value={branch} onChange={(event) => onChange({ branch: event.target.value })}>
          <option value="">{t('invoices.allBranches')}</option>
          {branches.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>{t('invoices.status')}</span>
        <select value={status} onChange={(event) => onChange({ status: event.target.value })}>
          <option value="">{t('invoices.allStatuses')}</option>
          {statusCodes.map((code) => (
            <option key={code} value={code}>
              {t(`invoices.statusLabels.${code}`)}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>{t('invoices.aging')}</span>
        <select value={aging} onChange={(event) => onChange({ aging: event.target.value })}>
          <option value="">{t('invoices.allAging')}</option>
          {agingCodes.map((code) => (
            <option key={code} value={code}>
              {t(`invoices.agingLabels.${code}`)}
            </option>
          ))}
        </select>
      </label>
      <button className="button button--secondary clear-button" type="button" onClick={onClear}>
        {t('invoices.clearFilters')}
      </button>
    </div>
  </section>
);

export default InvoiceFilters;
