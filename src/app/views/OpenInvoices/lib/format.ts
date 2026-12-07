// Date and currency stay on en-US until bilingual mode selects the active locale.
const FORMAT_LOCALE = 'en-US';

export const formatMoney = (minorUnits: number, currency: string) =>
  new Intl.NumberFormat(FORMAT_LOCALE, { style: 'currency', currency }).format(minorUnits / 100);

export const formatDate = (value: string) =>
  new Intl.DateTimeFormat(FORMAT_LOCALE, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(new Date(`${value}T00:00:00Z`));

export const formatTimestamp = (value: string) =>
  new Intl.DateTimeFormat(FORMAT_LOCALE, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short'
  }).format(new Date(value));
