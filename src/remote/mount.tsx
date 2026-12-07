import { Component, type ErrorInfo, type ReactNode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';

import { createAppStore } from '../app/store';
import { PortalSession } from '../app/portal/PortalSession';
import { billingBasename } from '../app/portal/money';
import Routes from '../Routes';
import appCss from '../styles/app.css?inline';
import tailwindCss from '../styles/tailwind.css?inline';
import type { AccountId } from '../types/billing';
import {
  BILLING_PORTAL_CONTRACT_VERSION,
  type BillingPortalMountHandle,
  type BillingPortalMountOptions
} from './types';

const remoteCss = `${tailwindCss}\n${appCss.replace(':root {', ':host {')}`;

const resolveSyntheticAccount = (accountId: string): AccountId =>
  accountId === 'account-summit' ? 'account-summit' : 'account-power';

interface RemoteErrorBoundaryProps {
  children: ReactNode;
  onError: BillingPortalMountOptions['onError'];
}

interface RemoteErrorBoundaryState {
  failed: boolean;
}

class RemoteErrorBoundary extends Component<RemoteErrorBoundaryProps, RemoteErrorBoundaryState> {
  state: RemoteErrorBoundaryState = { failed: false };

  static getDerivedStateFromError(): RemoteErrorBoundaryState {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    this.props.onError({
      code: 'render-error',
      message: info.componentStack ? `${error.message}\n${info.componentStack}` : error.message
    });
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const applyBrandTokens = (container: HTMLElement, options: BillingPortalMountOptions) => {
  Object.entries(options.brandTokens).forEach(([property, value]) => {
    container.style.setProperty(property, value);
  });
};

export const mount = (container: HTMLElement, initialOptions: BillingPortalMountOptions): BillingPortalMountHandle => {
  if (initialOptions.contractVersion !== BILLING_PORTAL_CONTRACT_VERSION) {
    throw new Error(
      `Billing Portal contract ${BILLING_PORTAL_CONTRACT_VERSION} cannot satisfy host contract ${initialOptions.contractVersion}.`
    );
  }

  let options = initialOptions;
  const store = createAppStore();
  const shadowRoot = container.shadowRoot ?? container.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  const mountNode = document.createElement('div');
  let root: Root | undefined;

  style.textContent = remoteCss;
  mountNode.className = 'billing-portal-remote';
  shadowRoot.replaceChildren(style, mountNode);
  applyBrandTokens(container, options);
  root = createRoot(mountNode);

  const render = () => {
    // The host locale is stored on the mount node only. Copy stays English
    // until src/locales starts choosing "en" or "es" from this value.
    mountNode.lang = options.locale;
    root?.render(
      <RemoteErrorBoundary onError={options.onError}>
        <Provider store={store}>
          <BrowserRouter basename={billingBasename()}>
            <PortalSession>
              <Routes accountId={resolveSyntheticAccount(options.account.id)} onSearchChange={options.onSearchChange} />
            </PortalSession>
          </BrowserRouter>
        </Provider>
      </RemoteErrorBoundary>
    );
  };

  render();

  return {
    update(nextOptions) {
      options = {
        ...options,
        ...nextOptions,
        account: { ...options.account, ...nextOptions.account },
        brandTokens: { ...options.brandTokens, ...nextOptions.brandTokens }
      };
      applyBrandTokens(container, options);
      render();
    },
    unmount() {
      root?.unmount();
      root = undefined;
      shadowRoot.replaceChildren();
    }
  };
};
