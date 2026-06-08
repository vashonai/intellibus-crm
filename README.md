# intellibus-crm

A TypeScript monorepo managed with [pnpm workspaces](https://pnpm.io/workspaces) and [Turborepo](https://turbo.build/repo).

## Structure

```
apps/
  web/   # Vite + React frontend (consumes @intellibus/ui + @intellibus/shared)
  api/   # Express REST API (consumes @intellibus/shared)
packages/
  ui/                 # Shared React components
  shared/             # CRM domain types + helpers
  eslint-config/      # Shared ESLint flat config
  typescript-config/  # Shared tsconfig bases
```

Internal packages (`shared`, `ui`) export raw TypeScript from `src/` — no build
step. The bundlers in each app (Vite, tsup, tsx) compile them just-in-time.

## Prerequisites

- Node.js >= 20 (see `.nvmrc`)
- pnpm (run `corepack enable` to use the version pinned in `package.json`)

## Getting started

```bash
pnpm install
pnpm dev          # runs all apps' dev servers via Turborepo
```

- Web app: http://localhost:5173
- API: http://localhost:3001 (try `/health` and `/customers`)

## Scripts (run from the repo root)

| Command            | What it does                                   |
| ------------------ | ---------------------------------------------- |
| `pnpm dev`         | Start all dev servers                          |
| `pnpm build`       | Build every app/package (topological order)    |
| `pnpm lint`        | ESLint across the workspace                    |
| `pnpm typecheck`   | `tsc --noEmit` across the workspace            |
| `pnpm format`      | Format with Prettier                           |

Run a task for a single package with a filter, e.g.:

```bash
pnpm --filter @intellibus/web dev
pnpm --filter @intellibus/api build
```

## Adding a new package

1. Create `packages/<name>/` with a `package.json` named `@intellibus/<name>`.
2. Add `"@intellibus/<name>": "workspace:*"` to any consumer's dependencies.
3. Run `pnpm install` to link it.
