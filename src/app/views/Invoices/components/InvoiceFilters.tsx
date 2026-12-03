import { t } from 'src/locales';

type InvoiceFiltersProps = {
  search: string;
  startDate: string;
  endDate: string;
  amountMin: string;
  amountMax: string;
  branch: string;
  status: string;
  onSearch: (value: string) => void;
  onStartDate: (value: string) => void;
  onEndDate: (value: string) => void;
  onAmountMin: (value: string) => void;
  onAmountMax: (value: string) => void;
  onBranch: (value: string) => void;
  onStatus: (value: string) => void;
  onReset: () => void;
};

const field = 'h-10 w-full rounded-md border border-[#cccccc] bg-white px-3 text-sm text-[#222222]';

const InvoiceFilters = (props: InvoiceFiltersProps) => (
  <section className="rounded-md border border-[#cccccc] bg-white p-4">
    <div className="flex flex-wrap items-end gap-6">
      <label className="w-[400px] max-w-full text-xs text-[#222222]">
        {t('portal.searchInvoices')}
        <input
          type="search"
          value={props.search}
          placeholder={t('portal.searchPlaceholder')}
          aria-label={t('portal.searchInvoices')}
          className={`${field} mt-2`}
          onChange={(event) => props.onSearch(event.target.value)}
        />
      </label>
      <label className="text-xs text-[#222222]">
        {t('portal.dateRange')}
        <span className="mt-2 flex gap-2">
          <input type="date" aria-label={t('portal.dateRange')} value={props.startDate} className={field} onChange={(event) => props.onStartDate(event.target.value)} />
          <input type="date" aria-label={t('portal.dateRange')} value={props.endDate} className={field} onChange={(event) => props.onEndDate(event.target.value)} />
        </span>
      </label>
      <fieldset className="text-xs text-[#222222]">
        <legend>{t('portal.amountRange')}</legend>
        <span className="mt-2 flex gap-2">
          <input aria-label={t('portal.minimum')} placeholder={t('portal.minimum')} value={props.amountMin} className={`${field} w-28`} onChange={(event) => props.onAmountMin(event.target.value)} />
          <input aria-label={t('portal.maximum')} placeholder={t('portal.maximum')} value={props.amountMax} className={`${field} w-28`} onChange={(event) => props.onAmountMax(event.target.value)} />
        </span>
      </fieldset>
      <label className="text-xs text-[#222222]">
        {t('portal.branchLocation')}
        <select aria-label={t('portal.branchLocation')} value={props.branch} className={`${field} mt-2`} onChange={(event) => props.onBranch(event.target.value)}>
          <option>{t('portal.allBranches')}</option>
          <option>{t('portal.hockley')}</option>
          <option>{t('portal.dallas')}</option>
          <option>{t('portal.katy')}</option>
        </select>
      </label>
      <label className="text-xs text-[#222222]">
        {t('portal.status')}
        <select aria-label={t('portal.status')} value={props.status} className={`${field} mt-2`} onChange={(event) => props.onStatus(event.target.value)}>
          <option value="All open">{t('portal.allOpen')}</option>
          <option value="Past due">{t('portal.pastDue')}</option>
          <option value="Current">{t('portal.current')}</option>
          <option value="Disputed">{t('portal.disputed')}</option>
          <option value="No print">{t('portal.noPrint')}</option>
          <option value="Closed">{t('portal.closed')}</option>
        </select>
      </label>
      <button type="button" className="h-10 text-sm text-[#007fab] underline" onClick={props.onReset}>
        {t('portal.resetFilters')}
      </button>
    </div>
  </section>
);

export default InvoiceFilters;
