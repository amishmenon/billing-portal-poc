import type { AccountId, AgingCode, Invoice, InvoiceStatusCode } from '../../types/billing';

const branches = ['Dallas, TX', 'Hockley, TX', 'Katy, TX', 'Sugar Land, TX'];
const jobs = ['Willow Bend Tower', 'Sugarland Retail', 'Katy ISD Phase 2', 'Hockley Warehouse'];
const shipTos = ['WILLOW BEND TOWER', 'SUGARLAND RETAIL', 'KATY ISD PHASE 2', 'HOCKLEY WAREHOUSE'];
const statuses: InvoiceStatusCode[] = ['OPEN', 'OPEN', 'PAST_DUE', 'DISPUTED'];
const agingBuckets: AgingCode[] = ['CURRENT', 'DAYS_1_30', 'DAYS_31_60', 'DAYS_61_90', 'OVER_90'];

const isoDate = (date: Date) => date.toISOString().slice(0, 10);

const generateAccountInvoices = (accountId: AccountId, prefix: string, offset: number): Invoice[] =>
  Array.from({ length: 36 }, (_, index) => {
    const number = index + 1 + offset;
    const invoiceDate = new Date(Date.UTC(2026, 7, 18 - index * 3));
    const dueDate = new Date(invoiceDate);
    dueDate.setUTCDate(dueDate.getUTCDate() + 30);
    const amountMinor = 125_000 + ((number * 137_900) % 1_480_000);
    const status = statuses[index % statuses.length];
    const balanceMinor = status === 'DISPUTED' ? amountMinor : amountMinor - (index % 3) * 25_000;

    return {
      id: `${accountId}-${number}`,
      accountId,
      invoiceNumber: `${prefix}${String(420_000 + number).padStart(6, '0')}.${String((index % 3) + 1).padStart(3, '0')}`,
      invoiceDate: isoDate(invoiceDate),
      dueDate: isoDate(dueDate),
      poNumber: `PO-${8800 + number}`,
      salesOrder: `SO-${77000 + number}`,
      job: jobs[index % jobs.length],
      shipTo: shipTos[index % shipTos.length],
      branch: branches[(index + offset) % branches.length],
      amountMinor,
      balanceMinor,
      status,
      aging: agingBuckets[index % agingBuckets.length]
    };
  });

export const mockInvoices: Invoice[] = [
  ...generateAccountInvoices('account-power', 'S', 0),
  ...generateAccountInvoices('account-summit', 'R', 100)
];
