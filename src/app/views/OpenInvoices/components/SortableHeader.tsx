import type { InvoiceSortKey, SortDirection } from 'src/types/billing';

type SortableHeaderProps = {
  label: string;
  sortKey: InvoiceSortKey;
  activeKey: InvoiceSortKey;
  direction: SortDirection;
  onSort: (key: InvoiceSortKey) => void;
  numeric?: boolean;
};

const SortableHeader = ({ label, sortKey, activeKey, direction, onSort, numeric }: SortableHeaderProps) => {
  const active = activeKey === sortKey;

  return (
    <th scope="col" aria-sort={active ? (direction === 'asc' ? 'ascending' : 'descending') : 'none'}>
      <button className={`sort-button${numeric ? ' sort-button--numeric' : ''}`} onClick={() => onSort(sortKey)}>
        {label}
        <span aria-hidden="true">{active ? (direction === 'asc' ? '↑' : '↓') : '↕'}</span>
      </button>
    </th>
  );
};

export default SortableHeader;
