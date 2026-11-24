import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';

import type { InvoiceListRequest, InvoiceListResponse } from '../types/billing';
import { billingApiClient } from './mock/MockBillingApi';

export const invoiceApi = createApi({
  reducerPath: 'invoiceApi',
  baseQuery: fakeBaseQuery<{ message: string }>(),
  endpoints: (builder) => ({
    listInvoices: builder.query<InvoiceListResponse, InvoiceListRequest>({
      queryFn: async (request) => {
        try {
          return { data: await billingApiClient.listInvoices(request) };
        } catch (error) {
          return { error: { message: error instanceof Error ? error.message : 'Unknown invoice service error' } };
        }
      }
    })
  })
});

export const { useListInvoicesQuery } = invoiceApi;
