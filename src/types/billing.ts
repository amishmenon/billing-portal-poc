export type AccountId = 'account-power' | 'account-summit';
export type InvoiceStatusCode = 'OPEN' | 'PAST_DUE' | 'DISPUTED';
export type AgingCode = 'CURRENT' | 'DAYS_1_30' | 'DAYS_31_60' | 'DAYS_61_90' | 'OVER_90';
export type SortDirection = 'asc' | 'desc';
export type MockScenario = 'default' | 'empty' | 'error' | 'loading';

export type InvoiceSortKey =
  | 'invoiceNumber'
  | 'invoiceDate'
  | 'dueDate'
  | 'poNumber'
  | 'salesOrder'
  | 'job'
  | 'shipTo'
  | 'branch'
  | 'amountMinor'
  | 'balanceMinor'
  | 'status'
  | 'aging';

export interface BillingAccount {
  id: AccountId;
  name: string;
  accountNumber: string;
}

export interface Invoice {
  id: string;
  accountId: AccountId;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  poNumber: string;
  salesOrder: string;
  job: string;
  shipTo: string;
  branch: string;
  amountMinor: number;
  balanceMinor: number;
  status: InvoiceStatusCode;
  aging: AgingCode;
}

export interface InvoiceListRequest {
  accountId: AccountId;
  search: string;
  startDate: string;
  endDate: string;
  branch: string;
  status: InvoiceStatusCode | '';
  aging: AgingCode | '';
  sortKey: InvoiceSortKey;
  sortDirection: SortDirection;
  page: number;
  pageSize: number;
  scenario: MockScenario;
}

export interface InvoiceListResponse {
  items: Invoice[];
  totalCount: number;
  openBalanceMinor: number;
  asOf: string;
  currency: 'USD';
  availableBranches: string[];
}
