# Contributing

This repository is the Billing Portal frontend. It is separate from maX Portal. It does not use maX Portal's Helm charts, image pipeline, or Husky hooks.

Read [docs/creating-components.md](docs/creating-components.md) before adding UI. Read [TECNOLOGIAS.md](TECNOLOGIAS.md) for the stack and how to run the app.

## Branches

Create branches from `main`.

| Kind    | Pattern                            | Example                            |
| ------- | ---------------------------------- | ---------------------------------- |
| Feature | `feature/TICKET-short-description` | `feature/MAX-1234-open-invoices`   |
| Bugfix  | `bugfix/TICKET-short-description`  | `bugfix/MAX-1234-fix-invoice-sort` |
| Hotfix  | `hotfix/TICKET-short-description`  | `hotfix/MAX-1234-fix-remote-mount` |

Keep the description after the prefix to 40 characters or fewer.

## Commits

Use a short imperative subject that says why the change exists.

```text
feat: add the open invoices date filter
fix: ignore unknown invoice status query params
```

## Checks

From the repository root:

```sh
npm install
npm test
npm run lint
npm run build
```

`npm run prettier` checks formatting. `npm run prettier-write` applies it.

Do not commit `node_modules` or `dist`.
