# AL-AIBTIKAR Import & Export — Project Plan

## 1. Stage 1 status

This document is part of the planning-and-architecture stage only. No application source, dependency manifest, database migration, or deployment configuration has been created.

### Repository inspection

- The selected workspace contains only `work/` and `outputs/`; both contained no project source at inspection time.
- There is no frontend, backend, package manifest, lockfile, database schema, environment file, test suite, or hosting configuration to preserve.
- The surrounding user profile is a separate Git working tree with unrelated changes. It is explicitly outside this project and must not be modified.
- The two supplied attachments contain requirements only. The referenced company logo and company-information document/image were not attached.
- This is therefore a greenfield implementation. Stage 2 should initialize a new monorepo inside this workspace only after explicit approval.

## 2. Product definition

AL-AIBTIKAR needs two connected products:

1. A bilingual, search-engine-accessible B2B corporate website and product catalog for buyers, suppliers, and partners in Egypt and Gulf markets.
2. A protected CMS and operations dashboard through which authorized staff manage every public content area, catalog records, media, SEO, inquiries, quotes, users, and settings.

The primary public conversion is a qualified product or business inquiry. The primary admin task is publishing accurate bilingual content without developer assistance.

## 3. Confirmed requirements

### Public experience

- English and Arabic with complete LTR/RTL behavior.
- Home, About, Products, Product Details, Import & Export, Quality, Contact, Request a Quote, Privacy, and error pages.
- Searchable/filterable product catalog and individual product SEO.
- Server-rendered public content, canonical URLs, localized metadata, structured data, sitemap, and robots controls.
- Responsive, accessible, premium agricultural-trade visual design with restrained motion.
- Contact and quote forms stored in PostgreSQL, protected from automated abuse, and visible in the dashboard.

### Administration

- Secure sign-in, recovery, session management, role-based authorization, and activity logs.
- Working CRUD and publishing flows for products, categories, pages, sections, services, countries/markets, media, SEO, redirects, inquiries, quotes, users, roles, and settings.
- Bilingual structured content fields and typed page sections that can be enabled, disabled, and reordered.
- Media upload to object storage, image metadata, validation, safe deletion, and usage tracking.
- Dashboard metrics based only on real application data. Traffic charts appear only after an analytics provider is configured.

### Quality attributes

- Strict TypeScript, validation at every trust boundary, centralized errors, automated tests, observability, backups, and documented deployment.
- No invented company facts, statistics, certifications, contact details, product specifications, or markets.
- Development seed records must be conspicuously marked as development-only and must never run in production.

## 4. Recommended technical baseline

| Area | Decision |
| --- | --- |
| Repository | npm workspaces monorepo with `apps/web`, `apps/api`, and shared packages |
| Public frontend | React + Vite SSR, React Router, TypeScript, Tailwind CSS |
| Admin frontend | React routes within the web app; client-heavy and protected, using the same design system |
| Data access | Axios client, TanStack Query for server state, Zustand only for cross-feature UI/session state |
| Forms | React Hook Form + Zod; shared schemas where safe |
| Motion/icons | Framer Motion and Lucide; reduced-motion support required |
| Backend | Node.js + Express + TypeScript, layered routes/controllers/services/repositories |
| Database | Managed PostgreSQL + Prisma ORM and reviewed migrations |
| Sessions | Short-lived access cookie plus rotated, hashed refresh-session token; no browser storage tokens |
| Files | S3-compatible private object storage with signed operations and CDN delivery |
| Shared infrastructure | Redis in production for distributed rate limits, short-lived cache, and background-job coordination |
| SEO | Server rendering for every public route; cache invalidation on publish; per-locale metadata and JSON-LD |
| Testing | Vitest/Testing Library, API integration tests, and Playwright end-to-end tests |
| Delivery | Containerized web and API services, managed database/storage/Redis, CI quality gates |

Exact package versions will be locked during Stage 2 after checking the implementation environment and current supported releases.

## 5. Scope boundaries

### Included

- All pages and modules named in the approved requirements.
- Content workflow of draft, scheduled-ready architecture, publish, unpublish, and revision history for important content.
- CSV exports for inquiries and quotes.
- SMTP notifications and editable templates once valid SMTP details are supplied.
- Analytics integration hooks and consent-aware loading; no fabricated analytics.

### Not assumed

- E-commerce checkout, online payments, customer accounts, inventory/ERP integration, live shipping rates, marketplace feeds, or multilingual content beyond Arabic and English.
- Claims of certifications, farms, packing facilities, cold-chain capabilities, export volume, or years in business.
- A specific cloud vendor, email provider, analytics platform, or map account before approval.

Any addition to these boundaries should be treated as a scoped change.

## 6. Content and data policy

- Unknown public fields remain unpublished or display no value; optional UI blocks collapse cleanly.
- Admin forms may show explicit “Awaiting verification” placeholders, never those placeholders on published pages.
- Every translatable entity records Arabic and English independently. Publishing rules identify missing required translations.
- Rich text is a constrained structured document or sanitized allow-listed HTML, not arbitrary scripts or markup.
- Destructive actions use confirmation, dependency checks, authorization, audit logging, and soft deletion where recovery is useful.

## 7. Implementation roadmap and gates

### Stage 2 — Project foundation

Deliverables:

- Initialize workspaces, strict TypeScript, lint/format/test conventions, environment validation, and CI skeleton.
- Establish web and API entry points, routing, Tailwind tokens, accessible UI primitives, API client, query provider, error boundaries, i18n shell, and shared schemas.
- Configure Prisma against a developer PostgreSQL instance without yet implementing the full business schema.
- Produce a recognizable but bounded design-system preview, not the complete site.

Acceptance gate:

- Web and API start successfully; health endpoint responds; production-oriented builds compile; foundational tests run; no secrets are committed.

### Stage 3 — Database and backend

Deliverables:

- Approved schema and migrations, repositories/services/controllers, authentication, RBAC, content/catalog/media/SEO/inquiry/quote/settings APIs, audit logging, and OpenAPI generation.
- Object-storage upload flow and SMTP/job abstractions.

Acceptance gate:

- Migration applies to a clean database; authorization and module integration tests pass; API contract is reviewed; security controls are demonstrable.

### Stage 4 — Public website

Deliverables:

- All public routes, responsive LTR/RTL layouts, CMS/API integration, real empty/loading/error states, forms, catalog, galleries, and restrained animation.
- Content uses verified source material only.

Acceptance gate:

- Each route renders from the backend in both locales; keyboard/mobile checks and public journey tests pass.

### Stage 5 — Admin dashboard

Deliverables:

- All dashboard modules, forms, filters, tables, uploads, editors, publishing, exports, settings, user/role controls, and activity log.

Acceptance gate:

- Role matrix is enforced server-side; critical CRUD and publishing journeys pass end to end; every visible action is functional or intentionally disabled with explanation.

### Stage 6 — SEO and optimization

Deliverables:

- Metadata, localized canonical/hreflang strategy, JSON-LD, sitemap, robots controls, redirects, SEO audits, image delivery, caching, and bundle/performance work.

Acceptance gate:

- Rendered HTML contains meaningful content and correct metadata; representative performance/accessibility/SEO audits meet approved budgets.

### Stage 7 — Testing and quality assurance

Deliverables:

- Full automated suite, responsive and browser matrix, Arabic/English and permission testing, security checks, bug fixes, and release candidate.

Acceptance gate:

- No unresolved release-blocking defects; all reported results are from executed tests; known lower-severity issues are documented and accepted.

### Stage 8 — Production and deployment

Deliverables:

- Production infrastructure configuration, migrations, storage, SMTP, domain/TLS, backups, monitoring, runbooks, release and rollback procedures, and verified live deployment.

Acceptance gate:

- Smoke tests pass in production, backups and restoration procedure are verified, monitoring is active, and credentials are transferred securely.

After every stage, work stops for explicit approval.

## 8. Stage reporting template

Each completion report will include:

- Completed scope and acceptance criteria.
- Files created or changed.
- Exact tests/checks executed and results.
- Security, performance, or content concerns.
- Known issues and deferred items.
- Decision or approval required for the next stage.

## 9. Inputs required before affected features are finalized

These do not block approval of the architecture, but they block final production content or integration:

- Original logo files (prefer SVG/PDF plus transparent PNG) and any brand guide.
- Company-information source document/image and verified Arabic/English company copy.
- Verified contact details, address, map location, social profiles, legal/privacy wording, and authorized target markets.
- Product catalog, photos, categories, specifications, origin/packaging/storage details, and availability rules.
- Approved hosting region/vendor, domain/DNS access, object storage, SMTP, and backup retention.
- Analytics and consent preference, if analytics is desired.

## 10. Recommended approval decisions

Approval of Stage 1 should confirm:

1. React/Vite server rendering rather than build-time-only prerendering, so CMS changes remain immediately indexable.
2. A single monorepo with separately deployable web and API services.
3. Locale-prefixed canonical URLs (`/en/...` and `/ar/...`) with compatibility redirects from unprefixed routes.
4. S3-compatible object storage and Redis as production infrastructure.
5. Structured typed CMS sections rather than unrestricted page-builder HTML.
6. The role baseline: Super Admin, Admin, and Content Manager, with configurable permissions.

No Stage 2 action should start until these decisions are explicitly approved or amended.
