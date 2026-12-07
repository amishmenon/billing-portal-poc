export const money = (amount: number) =>
  `$${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const parseMoney = (value: string) => Number(String(value).replace(/[^0-9.]/g, '')) || 0;

export const downloadCsv = (filename: string, rows: string[][]) => {
  const csv = rows
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
};

export const mailAbout = (subject: string) => {
  window.location.href = `mailto:?subject=${encodeURIComponent(subject)}`;
};

/** Aging is measured against 19 Aug 2026, the same as-of date as the prototype. */
export const AGING_AS_OF = new Date(2026, 7, 19);

export const AGING_BUCKETS = ['Current', '1–30 days', '31–60 days', '61–90 days', 'Over 90 days'] as const;

export type AgingBucket = (typeof AGING_BUCKETS)[number];

export const bucketOf = (due: string): AgingBucket => {
  const [month, day, year] = due.split('/').map(Number);
  const dueDate = new Date(year, month - 1, day);
  const days = Math.round((AGING_AS_OF.getTime() - dueDate.getTime()) / 86400000);
  if (days <= 0) return 'Current';
  if (days <= 30) return '1–30 days';
  if (days <= 60) return '31–60 days';
  if (days <= 90) return '61–90 days';
  return 'Over 90 days';
};

export const billingBasename = () =>
  window.location.pathname === '/invoices-v2' || window.location.pathname.startsWith('/invoices-v2/')
    ? '/invoices-v2'
    : undefined;
