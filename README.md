# Billing Portal micro-frontend POC

This is an independently runnable React/Vite proof of concept for the Billing Portal Open Invoices experience. It demonstrates a genuine application boundary: the POC owns its package, entry point, router, Redux store, RTK Query API layer, styles, tests, build, and documentation. It neither imports from nor requires the maX Portal application.

All accounts, invoices, and service behavior are synthetic. The app makes no network requests and requires no authentication, backend, payment provider, DNS, or production infrastructure.

## Run locally

Prerequisite: a current Node.js LTS release with npm.

From the root of this repository:

```sh
npm install
npm run dev
```

Open <http://localhost:4174/invoices/open>.

Other commands:

```sh
npm test          # run the Vitest suite
npm run build     # type-check and create a production build
npm run preview   # serve the production build on port 4174
```

Vite's history fallback supports direct loads and refreshes of `/invoices/open` in development and preview.

## Routes and scenarios

- `/` redirects to `/invoices/open`
- `/invoices/open` renders Open Invoices
- Any unknown path renders a not-found page with a link back to Open Invoices

Mock scenarios are controlled by the preserved `scenario` URL parameter:

- `/invoices/open` — normal deterministic data and simulated latency
- `/invoices/open?scenario=empty` — successful empty response
- `/invoices/open?scenario=error` — service error with retry
- `/invoices/open?scenario=loading` — persistent loading for visual testing

## State ownership

The POC deliberately separates three kinds of state:

1. **Server-like data:** the app-owned Redux store contains RTK Query. Its cache key is the typed `InvoiceListRequest`, including account, filters, sort, page, page size, and scenario. There is no traditional invoice slice.
2. **URL state:** React Router search parameters own search, date range, branch, status, aging, sort, page, page size, and mock scenario. These settings survive refresh and can be shared.
3. **Local UI state:** selected invoice IDs and balances remain local to the page. Changing the bill-to account clears selection.

## Mock API boundary

`src/api/BillingApi.ts` defines the replaceable `BillingApi.listInvoices(request)` contract. The asynchronous adapter in `src/api/mock` applies search, filters, sorting, and pagination before returning a typed page and summary. UI components consume the generated RTK Query hook and never import fixture arrays.

Money is represented as integer minor units. Dates and timestamps use ISO strings. Status and aging values are stable machine-readable codes; presentation code owns labels and `Intl` formatting.

To integrate the Java WebFlux Billing API, implement `BillingApi` with an HTTP client and inject it into the RTK Query endpoint in place of `MockBillingApi`. If the server preserves the request and response contract, the page and its URL/local state do not need to change. Production integration must also map transport errors and cancellation into the endpoint error model.

## Non-goals

This POC intentionally does not implement payments, disputes, notes, invoice/POD downloads, exports, order details, host-application navigation integration, analytics, or translations. The selection summary explicitly identifies payments as unavailable rather than presenting a no-op control.

## Future production work

- Entra authentication and session handling
- Server-side bill-to account authorization
- Real Java WebFlux Billing API and production error semantics
- Hosted checkout for payments
- Signed invoice and POD document URLs
- Monitoring, logging, tracing, and analytics
- Subdomain deployment, asset hosting, and maX Portal navigation configuration
- Production accessibility, browser, performance, and security validation
