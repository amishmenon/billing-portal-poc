import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { App } from './App';
import { createAppStore } from './store';

const CONFIGURED_MAX_PORTAL_URL = 'https://max.example.test/invoices';

const renderApp = () =>
  render(
    <Provider store={createAppStore()}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  );

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('maX Portal navigation', () => {
  it('uses the configured maX Portal URL for both back-links', () => {
    vi.stubEnv('VITE_MAX_PORTAL_URL', CONFIGURED_MAX_PORTAL_URL);

    renderApp();

    const links = screen.getAllByRole('link', { name: 'Back to maX Portal' });
    expect(links).toHaveLength(2);
    links.forEach((link) => expect(link).toHaveAttribute('href', CONFIGURED_MAX_PORTAL_URL));
  });
});
