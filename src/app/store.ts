import { configureStore } from '@reduxjs/toolkit';

import { invoiceApi } from '../api/invoiceApi';

export const createAppStore = () =>
  configureStore({
    reducer: {
      [invoiceApi.reducerPath]: invoiceApi.reducer
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(invoiceApi.middleware)
  });

export type AppStore = ReturnType<typeof createAppStore>;
