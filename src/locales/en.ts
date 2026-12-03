import { portalEn } from './portalEn';
import type { Messages } from './types';

export const en = {
  document: {
    title: 'Billing Portal POC',
    description: 'Standalone Billing Portal micro-frontend proof of concept'
  },
  app: {
    brand: 'Billing Portal',
    pocLabel: 'POC — synthetic data',
    billToAccount: 'Bill-to account',
    backToMax: 'Back to maX Portal',
    pageNotFound: 'Page not found',
    pageNotFoundBody: 'The requested Billing Portal POC page does not exist.',
    goToOpenInvoices: 'Go to Open Invoices'
  },
  invoices: {
    eyebrow: 'Invoices',
    title: 'Open Invoices',
    asOf: 'As of {{asOf}}',
    retrieving: 'Retrieving current synthetic data',
    updating: 'Updating…',
    summaryLabel: 'Invoice summary',
    matchingInvoices: 'Matching invoices',
    openBalance: 'Open balance',
    filtersLabel: 'Invoice filters',
    search: 'Search invoices',
    searchPlaceholder: 'Invoice, PO, sales order, job, or ship-to',
    startDate: 'Start date',
    endDate: 'End date',
    branch: 'Branch',
    allBranches: 'All branches',
    status: 'Status',
    allStatuses: 'All statuses',
    aging: 'Aging',
    allAging: 'All aging',
    clearFilters: 'Clear filters',
    resultsLabel: 'Open invoice results',
    loadingTitle: 'Loading open invoices',
    loadingBody: 'Retrieving synthetic billing records…',
    errorTitle: 'Invoices could not be loaded',
    errorBody: 'The synthetic invoice service returned an error. Try the request again.',
    retry: 'Retry',
    emptyTitle: 'No open invoices found',
    emptyBody: 'Try changing the filters, account, or mock scenario.',
    selectAll: 'Select all invoices on this page',
    selectInvoice: 'Select invoice {{invoiceNumber}}',
    columns: {
      invoice: 'Invoice',
      invoiceDate: 'Invoice date',
      dueDate: 'Due date',
      poNumber: 'PO number',
      salesOrder: 'Sales order',
      job: 'Job',
      shipTo: 'Ship-to',
      branch: 'Branch',
      amount: 'Amount',
      balance: 'Balance',
      status: 'Status',
      aging: 'Aging'
    },
    statusLabels: {
      OPEN: 'Open',
      PAST_DUE: 'Past due',
      DISPUTED: 'Disputed'
    },
    agingLabels: {
      CURRENT: 'Current',
      DAYS_1_30: '1–30 days',
      DAYS_31_60: '31–60 days',
      DAYS_61_90: '61–90 days',
      OVER_90: 'Over 90 days'
    },
    showing: 'Showing {{from}}–{{to}} of {{total}}',
    rowsPerPage: 'Rows per page',
    previous: 'Previous',
    next: 'Next',
    pageOf: 'Page {{page}} of {{pages}}',
    invoicesSelected: '{{count}} invoices selected',
    selectedBalance: 'Selected balance',
    paymentsUnavailable: 'Payments are unavailable in this POC.'
  },
  portal: portalEn
} satisfies Messages;
