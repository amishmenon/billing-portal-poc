import type { AgingCode, InvoiceStatusCode } from '../types/billing';
import type { PortalCopy } from './portalEn';

export type Messages = {
  document: {
    title: string;
    description: string;
  };
  app: {
    brand: string;
    pocLabel: string;
    billToAccount: string;
    backToMax: string;
    pageNotFound: string;
    pageNotFoundBody: string;
    goToOpenInvoices: string;
  };
  invoices: {
    eyebrow: string;
    title: string;
    asOf: string;
    retrieving: string;
    updating: string;
    summaryLabel: string;
    matchingInvoices: string;
    openBalance: string;
    filtersLabel: string;
    search: string;
    searchPlaceholder: string;
    startDate: string;
    endDate: string;
    branch: string;
    allBranches: string;
    status: string;
    allStatuses: string;
    aging: string;
    allAging: string;
    clearFilters: string;
    resultsLabel: string;
    loadingTitle: string;
    loadingBody: string;
    errorTitle: string;
    errorBody: string;
    retry: string;
    emptyTitle: string;
    emptyBody: string;
    selectAll: string;
    selectInvoice: string;
    columns: {
      invoice: string;
      invoiceDate: string;
      dueDate: string;
      poNumber: string;
      salesOrder: string;
      job: string;
      shipTo: string;
      branch: string;
      amount: string;
      balance: string;
      status: string;
      aging: string;
    };
    statusLabels: Record<InvoiceStatusCode, string>;
    agingLabels: Record<AgingCode, string>;
    showing: string;
    rowsPerPage: string;
    previous: string;
    next: string;
    pageOf: string;
    invoicesSelected: string;
    selectedBalance: string;
    paymentsUnavailable: string;
  };
  portal: PortalCopy;
};

export type MessagePath = {
  [K in keyof Messages & string]: Messages[K] extends string
    ? K
    : {
        [P in keyof Messages[K] & string]: Messages[K][P] extends string
          ? `${K}.${P}`
          : `${K}.${P}.${keyof Messages[K][P] & string}`;
      }[keyof Messages[K] & string];
}[keyof Messages & string];
