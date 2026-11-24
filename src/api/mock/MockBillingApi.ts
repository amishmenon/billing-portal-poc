import type { BillingApi } from '../BillingApi';
import type { Invoice, InvoiceListRequest, InvoiceListResponse } from '../../types/billing';
import { mockInvoices } from './mockInvoices';

const AS_OF = '2026-08-18T15:30:00.000Z';
const delay = (milliseconds: number) => new Promise((resolve) => window.setTimeout(resolve, milliseconds));

const searchableText = (invoice: Invoice) =>
  [
    invoice.invoiceNumber,
    invoice.poNumber,
    invoice.salesOrder,
    invoice.job,
    invoice.shipTo
  ]
    .join(' ')
    .toLocaleLowerCase();

const compare = (left: string | number, right: string | number) =>
  typeof left === 'number' && typeof right === 'number'
    ? left - right
    : String(left).localeCompare(String(right));

export class MockBillingApi implements BillingApi {
  async listInvoices(request: InvoiceListRequest): Promise<InvoiceListResponse> {
    if (request.scenario === 'loading') {
      return new Promise<InvoiceListResponse>(() => undefined);
    }

    await delay(350);

    if (request.scenario === 'error') {
      throw new Error('The synthetic invoice service is unavailable.');
    }

    const accountInvoices = mockInvoices.filter((invoice) => invoice.accountId === request.accountId);
    const availableBranches = [...new Set(accountInvoices.map(({ branch }) => branch))].sort();
    const search = request.search.trim().toLocaleLowerCase();
    const filtered =
      request.scenario === 'empty'
        ? []
        : accountInvoices.filter(
            (invoice) =>
              (!search || searchableText(invoice).includes(search)) &&
              (!request.startDate || invoice.invoiceDate >= request.startDate) &&
              (!request.endDate || invoice.invoiceDate <= request.endDate) &&
              (!request.branch || invoice.branch === request.branch) &&
              (!request.status || invoice.status === request.status) &&
              (!request.aging || invoice.aging === request.aging)
          );

    filtered.sort((left, right) => {
      const result = compare(left[request.sortKey], right[request.sortKey]);
      return request.sortDirection === 'asc' ? result : -result;
    });

    const start = (request.page - 1) * request.pageSize;
    return {
      items: filtered.slice(start, start + request.pageSize),
      totalCount: filtered.length,
      openBalanceMinor: filtered.reduce((total, invoice) => total + invoice.balanceMinor, 0),
      asOf: AS_OF,
      currency: 'USD',
      availableBranches
    };
  }
}

export const billingApiClient: BillingApi = new MockBillingApi();
