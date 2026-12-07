import { t } from 'src/locales';

type SelectedCountProps = {
  count: number;
};

const SelectedCount = ({ count }: SelectedCountProps) => {
  const [prefix, suffix] = t('invoices.invoicesSelected', { count }).split(String(count));

  return (
    <div>
      {prefix}
      <strong>{count}</strong>
      {suffix}
    </div>
  );
};

export default SelectedCount;
