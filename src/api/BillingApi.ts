import type { InvoiceListRequest, InvoiceListResponse } from '../types/billing';

export interface BillingApi {
  listInvoices(request: InvoiceListRequest): Promise<InvoiceListResponse>;
}
