# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### `artifacts/scottsdale-roofing` (`@workspace/scottsdale-roofing`)

Scottsdale Elite Roofing marketing website. React + Vite + Tailwind CSS + Framer Motion.

**Features:**
- Weather-driven hero section (OpenWeatherMap, lat 33.4942 / lon -111.9261, 10-min refresh)
- Sunny mode: Heat-Shield headline | Storm mode: Emergency Monsoon Repair headline
- Manual demo toggle (Sunny/Storm override)
- AZROC #188504 compliance: authority strip + sticky navbar + footer
- Glassmorphism navbar + cards (`glass`, `glass-card` CSS classes)
- Design system: Matte Charcoal (#1A1A1B), Deep Slate (#2F2F31), Warm Copper (#B87333)
- Fonts: Playfair Display (headings), Inter (body)
- Trust bar with grayscale-to-color hover logos
- 3-card service grid with staggered Framer Motion entrance
- Before/after interactive drag slider with 2 project tabs
- Financing calculator (amortization formula, default $15k / 60mo / 6.9% APR)
- 2-step lead form (ZIP + service → phone → localStorage persist)
- Mobile sticky bottom CTA bar (appears after 400px scroll)
- `.env.example` with `VITE_WEATHER_API_KEY` documented

**Key files:**
- `src/App.tsx` — root component, weather hook wired
- `src/hooks/useWeather.ts` — OpenWeatherMap integration
- `src/hooks/useLeadForm.ts` — 2-step form state + localStorage
- `src/components/` — AuthorityStrip, Navbar, Hero, TrustBar, ServiceGrid, BeforeAfterSlider, FinancingCalculator, LeadForm, Footer, StickyCallBar
- `src/index.css` — full design system, glass utilities, copper animations
- `.env.example` — env var documentation
- `.gitignore` — standard ignore rules

**Additional sections (v2):**
- `RoofHealthCalculator` — 4-question quiz, scoring (-0 to -100), animated SVG gauge, localStorage persist
- `WeatherWidget` — live temp/condition/humidity/wind display + contextual alert banners (wind>15mph, rain, >100°F)
- `NeighborhoodGallery` — filterable 3-col grid (Arcadia/Silverleaf/PV/DC Ranch), modal detail view, Unsplash images
- `InsuranceClaimAssistant` — full claim form with photo upload/preview, insurance dropdown, authorization checkbox

**GitHub Pages config:**
- `package.json`: `homepage`, `predeploy`, `deploy` scripts; `gh-pages` dev dependency
- `vite.config.ts`: base falls back to `/scottsdale-elite-roofing/` when `BASE_PATH` env not set

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   └── api-server/         # Express API server
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts, run via `pnpm --filter @workspace/scripts run <script>`
├── pnpm-workspace.yaml     # pnpm workspace (artifacts/*, lib/*, lib/integrations/*, scripts)
├── tsconfig.base.json      # Shared TS options (composite, bundler resolution, es2022)
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references. This means:

- **Always typecheck from the root** — run `pnpm run typecheck` (which runs `tsc --build --emitDeclarationOnly`). This builds the full dependency graph so that cross-package imports resolve correctly. Running `tsc` inside a single package will fail if its dependencies haven't been built yet.
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck; actual JS bundling is handled by esbuild/tsx/vite...etc, not `tsc`.
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array. `tsc --build` uses this to determine build order and skip up-to-date packages.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Packages

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes live in `src/routes/` and use `@workspace/api-zod` for request and response validation and `@workspace/db` for persistence.

- Entry: `src/index.ts` — reads `PORT`, starts Express
- App setup: `src/app.ts` — mounts CORS, JSON/urlencoded parsing, routes at `/api`
- Routes: `src/routes/index.ts` mounts sub-routers; `src/routes/health.ts` exposes `GET /health` (full path: `/api/health`)
- Depends on: `@workspace/db`, `@workspace/api-zod`
- `pnpm --filter @workspace/api-server run dev` — run the dev server
- `pnpm --filter @workspace/api-server run build` — production esbuild bundle (`dist/index.cjs`)
- Build bundles an allowlist of deps (express, cors, pg, drizzle-orm, zod, etc.) and externalizes the rest

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL. Exports a Drizzle client instance and schema models.

- `src/index.ts` — creates a `Pool` + Drizzle instance, exports schema
- `src/schema/index.ts` — barrel re-export of all models
- `src/schema/<modelname>.ts` — table definitions with `drizzle-zod` insert schemas (no models definitions exist right now)
- `drizzle.config.ts` — Drizzle Kit config (requires `DATABASE_URL`, automatically provided by Replit)
- Exports: `.` (pool, db, schema), `./schema` (schema only)

Production migrations are handled by Replit when publishing. In development, we just use `pnpm --filter @workspace/db run push`, and we fallback to `pnpm --filter @workspace/db run push-force`.

### `lib/api-spec` (`@workspace/api-spec`)

Owns the OpenAPI 3.1 spec (`openapi.yaml`) and the Orval config (`orval.config.ts`). Running codegen produces output into two sibling packages:

1. `lib/api-client-react/src/generated/` — React Query hooks + fetch client
2. `lib/api-zod/src/generated/` — Zod schemas

Run codegen: `pnpm --filter @workspace/api-spec run codegen`

### `lib/api-zod` (`@workspace/api-zod`)

Generated Zod schemas from the OpenAPI spec (e.g. `HealthCheckResponse`). Used by `api-server` for response validation.

### `lib/api-client-react` (`@workspace/api-client-react`)

Generated React Query hooks and fetch client from the OpenAPI spec (e.g. `useHealthCheck`, `healthCheck`).

### `scripts` (`@workspace/scripts`)

Utility scripts package. Each script is a `.ts` file in `src/` with a corresponding npm script in `package.json`. Run scripts via `pnpm --filter @workspace/scripts run <script>`. Scripts can import any workspace package (e.g., `@workspace/db`) by adding it as a dependency in `scripts/package.json`.
