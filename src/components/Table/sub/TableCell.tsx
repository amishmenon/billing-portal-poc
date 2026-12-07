import clsx from 'clsx';
import { useContext, useState } from 'react';

import { Link } from 'src/components/Link';
import { TableContext } from 'src/components/Table/Table';
import { TableRowContext } from 'src/components/Table/sub/TableRow';

/**
 * Types
 */
type Maybe<T> = T | undefined | null;
type TableCellProps = React.ComponentPropsWithoutRef<'td'>;

/**
 * Component
 */
export const TableCell: React.FC<TableCellProps> = (props) => {
  /**
   * Props
   */
  const { className, children, ...rest } = props;
  /**
   * Context
   */
  const { bleed, dense, grid, striped } = useContext(TableContext);
  const { href, target, title } = useContext(TableRowContext);

  /**
   * States
   */
  const [cellRef, setCellRef] = useState<Maybe<HTMLElement>>(null);

  /**
   * Render
   */
  return (
    <td
      ref={href ? setCellRef : undefined}
      {...rest}
      className={clsx(
        className,
        'relative px-4 first:pl-[var(--gutter,theme(spacing.2))] last:pr-[var(--gutter,theme(spacing.2))]',
        !striped && 'border-b border-zinc-950/5 dark:border-white/5',
        grid && 'border-l border-l-zinc-950/5 first:border-l-0 dark:border-l-white/5',
        dense ? 'py-2.5' : 'py-4',
        !bleed && 'sm:first:pl-1 sm:last:pr-1'
      )}
    >
      {href && (
        <Link
          data-row-link
          href={href}
          target={target}
          aria-label={title}
          tabIndex={cellRef?.previousElementSibling === null ? 0 : -1}
          className="absolute inset-0 focus:outline-none"
        />
      )}
      {children}
    </td>
  );
};
