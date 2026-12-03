import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';

import { App } from './app/App';
import { createAppStore } from './app/store';
import { billingBasename } from './app/portal/money';
import { t } from './locales';
import './styles/tailwind.css';
import './styles/app.css';

// English copy is applied after load. index.html keeps the same English
// title and description as a fallback before JavaScript runs.
document.title = t('document.title');
document.querySelector('meta[name="description"]')?.setAttribute('content', t('document.description'));

const store = createAppStore();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter basename={billingBasename()}>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
