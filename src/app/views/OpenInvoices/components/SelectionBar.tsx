import { t } from 'src/locales';
import { formatMoney } from 'src/app/views/OpenInvoices/lib/format';
import SelectedCount from 'src/app/views/OpenInvoices/components/SelectedCount';

type SelectionBarProps = {
  count: number;
  selectedTotal: number;
  currency: string;
};

const SelectionBar = ({ count, selectedTotal, currency }: SelectionBarProps) => (
  <aside className="selection-bar" aria-live="polite">
    <SelectedCount count={count} />
    <div>
      {t('invoices.selectedBalance')} <strong>{formatMoney(selectedTotal, currency)}</strong>
    </div>
    <span>{t('invoices.paymentsUnavailable')}</span>
  </aside>
);

export default SelectionBar;
