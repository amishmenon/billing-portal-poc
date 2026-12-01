import type { AgingCode, InvoiceStatusCode } from 'src/types/billing';

export const statusCodes: InvoiceStatusCode[] = ['OPEN', 'PAST_DUE', 'DISPUTED'];

export const agingCodes: AgingCode[] = ['CURRENT', 'DAYS_1_30', 'DAYS_31_60', 'DAYS_61_90', 'OVER_90'];
