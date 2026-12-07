import type { SelectHTMLAttributes } from 'react';

const chevron =
  'url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22 fill=%22%23525252%22%3E%3Cpath fill-rule=%22evenodd%22 d=%22M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z%22/%3E%3C/svg%3E")';

const SettingsSelect = ({ className = '', style, ...props }: SelectHTMLAttributes<HTMLSelectElement>) => (
  <select
    {...props}
    className={`h-9 w-full cursor-pointer appearance-none rounded-md border border-[#cccccc] bg-white px-3.5 pr-10 text-sm text-[#525252] focus:border-[#007fab] focus:outline-none focus:ring-1 focus:ring-[#007fab] ${className}`}
    style={{
      backgroundImage: chevron,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'right 14px center',
      backgroundSize: '20px',
      ...style
    }}
  />
);

export default SettingsSelect;
