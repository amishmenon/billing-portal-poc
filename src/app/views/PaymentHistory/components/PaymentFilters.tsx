import { t } from 'src/locales';

type PaymentFiltersProps = {
  search: string;
  amountMin: string;
  amountMax: string;
  method: string;
  status: string;
  onSearch: (value: string) => void;
  onMin: (value: string) => void;
  onMax: (value: string) => void;
  onMethod: (value: string) => void;
  onStatus: (value: string) => void;
  onReset: () => void;
  onExport: () => void;
};

const PaymentFilters = ({
  search,
  amountMin,
  amountMax,
  method,
  status,
  onSearch,
  onMin,
  onMax,
  onMethod,
  onStatus,
  onReset,
  onExport
}: PaymentFiltersProps) => (
  <div className="flex flex-wrap items-end gap-3 rounded-md border border-[#cccccc] bg-white p-4">
    <label className="text-xs">
      {t('portal.search')}
      <input className="mt-1 block h-9 rounded-md border border-[#cccccc] px-3" value={search} onChange={(event) => onSearch(event.target.value)} />
    </label>
    <label className="text-xs">
      {t('portal.minimum')}
      <input className="mt-1 block h-9 w-24 rounded-md border border-[#cccccc] px-3" value={amountMin} onChange={(event) => onMin(event.target.value)} />
    </label>
    <label className="text-xs">
      {t('portal.maximum')}
      <input className="mt-1 block h-9 w-24 rounded-md border border-[#cccccc] px-3" value={amountMax} onChange={(event) => onMax(event.target.value)} />
    </label>
    <label className="text-xs">
      {t('portal.method')}
      <select className="mt-1 block h-9 rounded-md border border-[#cccccc] px-3" value={method} onChange={(event) => onMethod(event.target.value)}>
        <option value="All methods">{t('portal.allMethods')}</option>
        <option value="ACH">ACH</option>
        <option value="Credit card">{t('portal.creditCard')}</option>
        <option value="Check">{t('portal.check')}</option>
      </select>
    </label>
    <label className="text-xs">
      {t('portal.status')}
      <select className="mt-1 block h-9 rounded-md border border-[#cccccc] px-3" value={status} onChange={(event) => onStatus(event.target.value)}>
        <option value="All statuses">{t('portal.allStatuses')}</option>
        <option value="Completed">{t('portal.completed')}</option>
        <option value="Pending">{t('portal.pending')}</option>
        <option value="Returned / NSF">{t('portal.returned')}</option>
        <option value="Reversed">{t('portal.reversed')}</option>
      </select>
    </label>
    <button type="button" className="h-9 text-sm text-[#007fab] underline" onClick={onReset}>
      {t('portal.resetFilters')}
    </button>
    <button type="button" className="ml-auto h-9 rounded-md border border-[#cccccc] px-3 text-xs" onClick={onExport}>
      {t('portal.exportLabel')}
    </button>
  </div>
);

export default PaymentFilters;
