import clsx from 'clsx';

/**
 * Types
 */
type TableHeadProps = React.ComponentPropsWithoutRef<'thead'>;

/**
 * Component
 */
export const TableHead: React.FC<TableHeadProps> = (props) => (
  <thead {...props} className={clsx(props.className, 'text-zinc-500 dark:text-zinc-400')} />
);
