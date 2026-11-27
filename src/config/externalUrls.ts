interface ExternalUrlConfig {
  readonly maxPortalUrl: string;
}

const LOCAL_MAX_PORTAL_URL = 'http://localhost:3000/invoices';

export const getExternalUrlConfig = (): ExternalUrlConfig => ({
  maxPortalUrl: import.meta.env.VITE_MAX_PORTAL_URL || LOCAL_MAX_PORTAL_URL
});
