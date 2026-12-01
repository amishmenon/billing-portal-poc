import clsx from 'clsx';
import { useContext } from 'react';

import { TableContext } from 'src/components/Table/Table';

/**
 * Types
 */
type TableHeaderProps = React.ComponentPropsWithoutRef<'th'>;

/**
 * Component
 */
export const TableHeader: React.FC<TableHeaderProps> = (props) => {
  /**
   * Context
   */
  const { bleed, grid } = useContext(TableContext);

  /**
   * Render
   */
  return (
    <th
      {...props}
      className={clsx(
        props.className,
        'border-b border-b-grey-light px-4 py-2 font-medium first:pl-[var(--gutter,theme(spacing.2))] last:pr-[var(--gutter,theme(spacing.2))] dark:border-b-white/10',
        grid && 'border-l border-l-zinc-950/5 first:border-l-0 dark:border-l-white/5',
        !bleed && 'sm:first:pl-1 sm:last:pr-1'
      )}
    />
  );
};
