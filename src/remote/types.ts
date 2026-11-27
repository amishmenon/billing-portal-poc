export const BILLING_PORTAL_CONTRACT_VERSION = 1 as const;

export type BillingPortalBrandTokens = Record<`--billing-${string}`, string>;

export interface BillingPortalRemoteError {
  code: string;
  message: string;
}

export interface BillingPortalAccountContext {
  id: string;
  name?: string;
  accountNumber?: string;
  billToId?: string;
  shipToId?: string;
}

export interface BillingPortalMountOptions {
  contractVersion: number;
  account: BillingPortalAccountContext;
  locale: string;
  search: string;
  brandTokens: BillingPortalBrandTokens;
  onSearchChange: (search: string) => void;
  onError: (error: BillingPortalRemoteError) => void;
}

export interface BillingPortalMountHandle {
  update: (options: Partial<BillingPortalMountOptions>) => void;
  unmount: () => void;
}
