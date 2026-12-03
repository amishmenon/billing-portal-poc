import { money } from 'src/app/portal/money';
import { t } from 'src/locales';

type SelectionBarProps = {
  count: number;
  total: number;
  onPayStatement: () => void;
  onContinue: () => void;
};

const SelectionBar = ({ count, total, onPayStatement, onContinue }: SelectionBarProps) => (

    <div className="mt-4 flex flex-wrap items-center gap-3 rounded-md border border-[#cccccc] bg-[#f2f5f7] px-4 py-3">
      <p className="text-sm font-bold">
        {t('portal.paymentTotal')} {money(total)}
      </p>
      <p className="text-xs text-[#525252]">{t('portal.selectedCount', { count })}</p>
      <button type="button" className="ml-auto h-10 rounded-md border border-[#cccccc] bg-white px-4 text-sm" onClick={onPayStatement}>
        {t('portal.payByStatement')}
      </button>
      <button
        type="button"
        disabled={count === 0}
        className="h-10 rounded-md bg-[#007fab] px-4 text-sm text-white disabled:cursor-not-allowed disabled:bg-[#cccccc]"
        onClick={onContinue}
      >
        {t('portal.continueToPayment')}
      </button>
    </div>
);

export default SelectionBar;
