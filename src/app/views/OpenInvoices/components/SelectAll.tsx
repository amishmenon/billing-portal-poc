import { useEffect, useRef } from 'react';

import { t } from 'src/locales';

type SelectAllProps = {
  checked: boolean;
  indeterminate: boolean;
  onChange: (checked: boolean) => void;
};

const SelectAll = ({ checked, indeterminate, onChange }: SelectAllProps) => {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <input
      ref={ref}
      type="checkbox"
      checked={checked}
      onChange={(event) => onChange(event.target.checked)}
      aria-label={t('invoices.selectAll')}
    />
  );
};

export default SelectAll;
