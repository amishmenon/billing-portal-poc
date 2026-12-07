# Creating components

Use this guide when adding UI to the Billing Portal. The app stays independent of maX Portal, but its folders follow the same idea: a page owns its screen, and shared pieces live outside that page.

## Where a component goes

Put a component in the first folder that matches how it is used.

| Used by                                                  | Folder                                |
| -------------------------------------------------------- | ------------------------------------- |
| One view only                                            | `src/app/views/<ViewName>/components` |
| The app shell (header, account switcher)                 | `src/app/layout`                      |
| The design system (table, link, buttons copied from maX) | `src/components`                      |
| Two or more views                                        | `src/features/<name>`                 |

Do not create `src/features` for a component that only one page uses. Move it there when a second view needs it.

Helpers that only one view needs (formatters, option lists) go in `src/app/views/<ViewName>/lib`.

## View folder

Each route gets its own folder. The folder name is the screen, not the file name.

```text
src/app/views/OpenInvoices/
  index.tsx                 page: data, URL state, composition
  OpenInvoicesPage.test.tsx tests for that screen
  components/               pieces only this page renders
  lib/                      helpers only this page needs
```

`index.tsx` is the page. It reads the route, loads data, and renders components. It should not contain a large block of markup for filters, tables, or toolbars.

`src/Routes.tsx` imports the page from the view folder. Add a new `<Route>` there when you add a view. Unknown paths use `src/app/views/NotFound`.

## File shape

One component per file. Name the file the same as the component. Use a default export.

```tsx
import { t } from 'src/locales';

type InvoiceFiltersProps = {
  search: string;
  onChange: (updates: Record<string, string>) => void;
};

const InvoiceFilters = ({ search, onChange }: InvoiceFiltersProps) => (
  <label>
    <span>{t('invoices.search')}</span>
    <input value={search} onChange={(event) => onChange({ search: event.target.value })} />
  </label>
);

export default InvoiceFilters;
```

Rules:

- Props are a named type next to the component. Do not use `React.FC` for new view components unless the file already does.
- Pass data and callbacks in. Do not read the URL or the store from a presentational component if the page already owns that state.
- Visible text, including `aria-label` and placeholders, comes from `src/locales`. Add the same key to `en.ts` and `es.ts`. The active locale stays English until bilingual mode is turned on. See the comment in `src/locales/index.ts`.
- Comments in code are English.
- Import other modules with the `src/` alias.

## What not to put in a component

- Mock account names, invoice numbers, jobs, and branches. Those stay in `src/api`.
- Route paths. Those stay in `src/Routes.tsx`.
- A second copy of the maX table. Use `src/components/Table` when a new screen needs the maX table. The Open Invoices POC table is still local markup; new screens should prefer the shared table.

## Layout

`src/app/App.tsx` only keeps app state and renders the shell plus routes. The header lives in `src/app/layout/AppShell.tsx`. Do not add page sections to `App.tsx`.
