import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';

import { App } from '../../app/App';
import { createAppStore } from '../../app/store';

const renderAt = (path: string) => {
  window.history.replaceState({}, '', path);
  return render(
    <Provider store={createAppStore()}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  );
};

describe('Open Invoices POC', () => {
  it('loads the default page and displays invoice rows', async () => {
    renderAt('/invoices/open');

    expect(screen.getByRole('status')).toHaveTextContent('Loading open invoices');
    expect(await screen.findByText('S420001.001')).toBeInTheDocument();
    expect(screen.getByText('36')).toBeInTheDocument();
  });

  it('updates results and URL parameters from search', async () => {
    const user = userEvent.setup();
    renderAt('/invoices/open');
    await screen.findByText('S420001.001');

    await user.type(screen.getByRole('searchbox', { name: 'Search invoices' }), 'Katy');

    await waitFor(() => expect(window.location.search).toContain('search=Katy'));
    expect((await screen.findAllByText('KATY ISD PHASE 2')).length).toBeGreaterThan(0);
    await waitFor(() => expect(screen.queryAllByText('WILLOW BEND TOWER')).toHaveLength(0));
  });

  it('renders the empty scenario', async () => {
    renderAt('/invoices/open?scenario=empty');
    expect(await screen.findByRole('heading', { name: 'No open invoices found' })).toBeInTheDocument();
  });

  it('renders the error scenario and retry action', async () => {
    const user = userEvent.setup();
    renderAt('/invoices/open?scenario=error');

    const retry = await screen.findByRole('button', { name: 'Retry' });
    expect(screen.getByRole('alert')).toHaveTextContent('Invoices could not be loaded');
    await user.click(retry);
    expect(retry).toBeEnabled();
  });

  it('clears selection and loads the other account when account changes', async () => {
    const user = userEvent.setup();
    renderAt('/invoices/open');
    await screen.findByText('S420001.001');

    await user.click(screen.getAllByRole('checkbox', { name: /Select invoice S/ })[0]);
    expect(screen.getByText('1', { selector: '.selection-bar strong' })).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText('Bill-to account'), 'account-summit');

    expect(screen.getByText('0', { selector: '.selection-bar strong' })).toBeInTheDocument();
    expect(await screen.findByText('R420101.001')).toBeInTheDocument();
  });

  it('renders when loaded directly at /invoices/open', async () => {
    renderAt('/invoices/open?pageSize=5&page=2');

    expect(screen.getByRole('heading', { name: 'Open Invoices' })).toBeInTheDocument();
    expect(await screen.findByText('Page 2 of 8')).toBeInTheDocument();
  });
});
