import type { ButtonHTMLAttributes } from 'react';

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { label: string };

const IconButton = ({ label, children, className = '', ...rest }: IconButtonProps) => (
  <button
    type="button"
    aria-label={label}
    title={label}
    className={`inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#cccccc] bg-white text-[#222222] hover:bg-[#e5eaee] ${className}`}
    {...rest}
  >
    {children}
  </button>
);

export default IconButton;
