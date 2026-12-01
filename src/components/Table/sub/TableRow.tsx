import clsx from 'clsx';
import { createContext, useContext } from 'react';

import { TableContext } from 'src/components/Table/Table';

/**
 * Types
 */
type TableRowContext = { href?: string; target?: string; title?: string };
type TableRowProps = TableRowContext & React.ComponentPropsWithoutRef<'tr'>;

/**
 * Context
 */
export const TableRowContext = createContext<TableRowContext>({});

/**
 * Component
 */
export const TableRow: React.FC<TableRowProps> = (props) => {
  /**
   * Props
   */
  const { href, target, title, className, ...rest } = props;
  /**
   * Context
   */
  const { striped } = useContext(TableContext);

  /**
   * Render
   */
  return (
    <TableRowContext.Provider value={{ href, target, title } as React.ContextType<typeof TableRowContext>}>
      <tr
        {...rest}
        className={clsx(
          className,
          href &&
            'has-[[data-row-link][data-focus]]:outline has-[[data-row-link][data-focus]]:outline-2 has-[[data-row-link][data-focus]]:-outline-offset-2 has-[[data-row-link][data-focus]]:outline-blue-500 dark:focus-within:bg-white/[2.5%]',
          striped && 'even:bg-zinc-950/[2.5%] dark:even:bg-white/[2.5%]',
          href && striped && 'hover:bg-zinc-950/5 dark:hover:bg-white/5',
          href && !striped && 'hover:bg-zinc-950/[2.5%] dark:hover:bg-white/[2.5%]'
        )}
      />
    </TableRowContext.Provider>
  );
};
