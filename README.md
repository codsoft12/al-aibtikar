# AL-AIBTIKAR Platform

Bilingual corporate website, product catalog, and CMS administration platform for AL-AIBTIKAR Import & Export.

## Current stage

Stage 2 foundation only. The repository contains the React/Vite SSR web foundation, Express API foundation, shared contracts, environment validation, design tokens, and baseline checks. Business modules and database models remain intentionally deferred until Stage 3 approval.

## Workspaces

- `apps/web`: React, Vite SSR, React Router, Tailwind CSS, shared UI foundations.
- `apps/api`: Express, Prisma foundation, validation, logging, and centralized errors.
- `packages/contracts`: transport-safe shared schemas and types.
- `outputs`: approved planning documents and stage reports.

## Local setup

1. Use the supported Node and npm versions declared in the root `package.json`.
2. Copy `.env.example` values into your local secret-management approach. Do not commit `.env` files.
3. Install dependencies with `npm install`.
4. Generate the Prisma client with `npm run prisma:generate`.
5. Start both services with `npm run dev`.

The web service is available at `http://localhost:5173` and proxies `/api` to the API at `http://localhost:4000`.

## Quality checks

- `npm run typecheck`
- `npm run lint`
- `npm test`
- `npm run build`
- `npm run prisma:validate`
