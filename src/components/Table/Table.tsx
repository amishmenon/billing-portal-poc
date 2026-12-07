import clsx from 'clsx';
import { createContext } from 'react';

/**
 * Types
 */
type TableContext = { bleed: boolean; dense: boolean; grid: boolean; striped: boolean };
type TableProps = {
  bleed?: boolean;
  dense?: boolean;
  grid?: boolean;
  striped?: boolean;
  stickyHeader?: boolean;
} & React.ComponentPropsWithoutRef<'div'>;

/**
 * Context
 */
export const TableContext = createContext<TableContext>({ bleed: false, dense: false, grid: false, striped: false });

/**
 * Component
 */
export const Table: React.FC<TableProps> = (props) => {
  /**
   * Props
   */
  const {
    bleed = false,
    dense = false,
    grid = false,
    striped = false,
    stickyHeader = false,
    className,
    children,
    ...rest
  } = props;
  const context = { bleed, dense, grid, striped };

  /**
   * Render
   */
  return (
    <TableContext.Provider value={context}>
      <div className="flow-root">
        <div
          {...rest}
          className={clsx(
            className,
            '-mx-[--gutter] whitespace-nowrap',
            stickyHeader ? 'overflow-x-visible' : 'overflow-x-auto'
          )}
        >
          <div
            className={clsx('inline-block min-w-full align-middle', !bleed && 'sm:px-[--gutter]')}
            data-testid="table-container"
          >
            <table className="min-w-full text-left text-sm/6 text-zinc-950 dark:text-white">{children}</table>
          </div>
        </div>
      </div>
    </TableContext.Provider>
  );
};
