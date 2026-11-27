import { mount } from "./mount";
import { BILLING_PORTAL_CONTRACT_VERSION } from "./types";

const remoteModule = {
  contractVersion: BILLING_PORTAL_CONTRACT_VERSION,
  mount,
};

export const init = () => undefined;

export const get = async (module: string) => {
  if (module !== "./mount") {
    throw new Error(`Billing Portal does not expose "${module}".`);
  }

  return () => remoteModule;
};
