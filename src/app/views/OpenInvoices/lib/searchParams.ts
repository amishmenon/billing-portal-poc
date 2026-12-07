import type { AgingCode, InvoiceSortKey, InvoiceStatusCode, MockScenario, SortDirection } from 'src/types/billing';
import { agingCodes, statusCodes } from 'src/app/views/OpenInvoices/lib/options';

const validScenarios = ['default', 'empty', 'error', 'loading'] as const satisfies readonly MockScenario[];
const validSortKeys = [
  'invoiceNumber',
  'invoiceDate',
  'dueDate',
  'poNumber',
  'salesOrder',
  'job',
  'shipTo',
  'branch',
  'amountMinor',
  'balanceMinor',
  'status',
  'aging'
] as const satisfies readonly InvoiceSortKey[];

const isOneOf = <T extends string>(value: string | null, allowed: readonly T[]): value is T =>
  value !== null && (allowed as readonly string[]).includes(value);

const positiveInteger = (value: string | null, fallback: number) => {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
};

export type InvoiceSearchState = {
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
};

export const parseInvoiceSearchParams = (params: URLSearchParams): InvoiceSearchState => {
  const status = params.get('status');
  const aging = params.get('aging');
  const sort = params.get('sort');
  const scenario = params.get('scenario');

  return {
    search: params.get('search') ?? '',
    startDate: params.get('startDate') ?? '',
    endDate: params.get('endDate') ?? '',
    branch: params.get('branch') ?? '',
    status: isOneOf(status, statusCodes) ? status : '',
    aging: isOneOf(aging, agingCodes) ? aging : '',
    sortKey: isOneOf(sort, validSortKeys) ? sort : 'dueDate',
    sortDirection: params.get('direction') === 'asc' ? 'asc' : 'desc',
    page: positiveInteger(params.get('page'), 1),
    pageSize: positiveInteger(params.get('pageSize'), 10),
    scenario: isOneOf(scenario, validScenarios) ? scenario : 'default'
  };
};
