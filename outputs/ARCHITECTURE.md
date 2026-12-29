# AL-AIBTIKAR — System Architecture

## 1. Architecture goals

- Search engines and link previews receive complete public content without executing client JavaScript.
- Administrative operations remain secure, traceable, and maintainable.
- Content updates publish without a frontend rebuild.
- English and Arabic are equal first-class locales.
- The system can deploy as independent services while sharing types and validation where appropriate.
- Vendor-specific infrastructure is isolated behind adapters.

## 2. Context and container view

```mermaid
flowchart LR
    V[Visitor / Buyer] --> CDN[CDN + WAF]
    A[Authorized Staff] --> CDN
    CDN --> WEB[React + Vite SSR Web Service]
    WEB --> API[Express REST API]
    API --> PG[(PostgreSQL)]
    API --> REDIS[(Redis)]
    API --> OBJ[(S3-compatible Object Storage)]
    API --> MAIL[SMTP / Email Provider]
    WEB --> IMG[Image CDN]
    API --> OBS[Logs, Metrics, Error Tracking]
    WEB --> OBS
```

The public domain terminates TLS at the CDN/reverse proxy. Browser calls use same-origin `/api/v1/...`; the proxy forwards them to the API. This avoids permissive CORS and supports secure first-party cookies. The web service performs public SSR and serves/hydrates the React application. Admin routes are protected client views backed by the same API.

## 3. Repository layout

```text
al-aibtikar/
├─ apps/
│  ├─ web/
│  │  ├─ src/
│  │  │  ├─ app/                 # providers, router, entry-client, entry-server
│  │  │  ├─ routes/
│  │  │  │  ├─ public/
│  │  │  │  └─ admin/
│  │  │  ├─ features/            # catalog, inquiries, CMS, SEO, auth, settings...
│  │  │  ├─ components/
│  │  │  │  ├─ ui/               # accessible low-level primitives
│  │  │  │  ├─ public/
│  │  │  │  └─ admin/
│  │  │  ├─ layouts/
│  │  │  ├─ hooks/
│  │  │  ├─ i18n/
│  │  │  ├─ lib/                 # API client, query client, metadata helpers
│  │  │  ├─ stores/              # limited cross-feature UI state
│  │  │  ├─ styles/
│  │  │  └─ types/
│  │  ├─ public/
│  │  ├─ server/                  # Node SSR host and API proxy
│  │  └─ tests/
│  └─ api/
│     ├─ src/
│     │  ├─ config/
│     │  ├─ modules/              # feature modules listed below
│     │  ├─ middleware/
│     │  ├─ infrastructure/       # Prisma, cache, mail, storage, jobs
│     │  ├─ shared/               # errors, pagination, logging, utilities
│     │  ├─ app.ts
│     │  └─ server.ts
│     ├─ prisma/
│     │  ├─ schema.prisma
│     │  ├─ migrations/
│     │  └─ seed.development.ts
│     └─ tests/
├─ packages/
│  ├─ contracts/                  # transport DTOs and shareable Zod schemas
│  ├─ eslint-config/
│  ├─ tsconfig/
│  └─ test-utils/
├─ docs/
├─ infrastructure/                # container and deployment templates
├─ .env.example
├─ package.json
└─ README.md
```

The API uses feature modules (`auth`, `users`, `roles`, `products`, `categories`, `pages`, `services`, `media`, `seo`, `inquiries`, `quotes`, `countries`, `settings`, `activity`, `dashboard`). Each module owns routes, validators, controller, service, repository, policies, and tests. Controllers translate HTTP only; business rules live in services; repositories are the only feature code that accesses Prisma.

## 4. Web rendering model

### Public routes

1. The SSR server resolves locale and route.
2. It requests published content from the internal API using a service identity/read-only path.
3. The route renders semantic HTML with title, description, canonical, hreflang, Open Graph/X metadata, and JSON-LD.
4. The server serializes only the safe query data needed for hydration.
5. The browser hydrates and TanStack Query manages subsequent navigation/refetching.

Public HTML may be cached at the CDN for a short interval with stale-while-revalidate. Publish/unpublish operations emit cache-invalidation events for the affected locale URLs, product/category pages, sitemap, and dependent home sections.

### Admin routes

- `/admin/login` is public; all other `/admin/*` routes require a valid session.
- The client uses a bootstrap `GET /api/v1/auth/me` request. Route guards improve UX, but API authorization is authoritative.
- Admin pages are not indexed and send `noindex, nofollow` plus restrictive cache headers.
- Tables use server-side pagination/filtering. Forms use shared DTO schemas without sharing database models.

## 5. CMS content model

The CMS is structured, not a free-form HTML page builder.

- `pages` defines route identity and publication state.
- `page_translations` defines localized title, slug, summary, and basic page copy.
- `page_sections` defines type, order, visibility, and design variant.
- `page_section_translations.content` is JSONB validated against a Zod schema selected by `section_type` (hero, split content, activities, product collection, values, markets, CTA, quality steps, and so on).
- A web-side section registry maps each approved type/variant to a tested React component.
- Unknown section types fail safely in admin previews and never inject executable markup.
- Content revisions store previous publishable payloads for comparison and rollback.

Products, categories, services, and countries remain normalized entities rather than being embedded in page JSON. Sections reference those entities by stable IDs or saved query configuration.

## 6. API architecture

- REST under `/api/v1` with JSON responses and explicit versioning.
- Zod validates params, query, and body before controllers.
- A consistent error envelope includes a safe code, message, field issues, request ID, and optional retry metadata.
- Cursor pagination is preferred for products/activity; offset pagination is allowed for bounded admin tables and exports.
- Optimistic concurrency uses `updatedAt` or a version number for high-risk editing to prevent accidental overwrites.
- OpenAPI is generated from route schemas and reviewed in Stage 3.
- Mutating admin requests require session authorization and CSRF proof.
- Idempotency keys protect form submissions and selected admin operations from duplicate retries.

## 7. Authentication and authorization

### Session design

- Passwords use Argon2id with parameters measured in the deployment environment.
- A successful login creates a server-side session and returns:
  - a short-lived signed access token in an `HttpOnly`, `Secure`, same-site cookie;
  - a longer-lived opaque refresh token, also `HttpOnly`, whose hash is stored with the session.
- Refresh tokens rotate on every use. Reuse detection revokes the token family and records a security event.
- Logout revokes the current session; Super Admin can revoke all sessions for a user.
- Password-reset tokens are random, short-lived, single-use, and hashed at rest.
- No authentication token is stored in localStorage or exposed to application JavaScript.

### RBAC

- Users can have one or more roles.
- Permissions are action/resource pairs such as `products.read`, `products.publish`, `users.manage`, and `settings.security.manage`.
- Route middleware checks permission; services also enforce record-level rules where needed.
- Suggested defaults:
  - Super Admin: all permissions and security settings.
  - Admin: operational modules, publishing, inquiries/quotes, and non-sensitive settings.
  - Content Manager: content/catalog/media/SEO editing with publishing capability configurable.

## 8. Media architecture

1. Admin requests an upload intent with filename, declared MIME type, byte size, and purpose.
2. API validates permission and limits, then creates a pending media record and short-lived signed upload URL.
3. Browser uploads directly to private object storage.
4. Admin calls finalize; the API verifies object metadata and queues malware/image processing.
5. Approved images produce immutable optimized variants (AVIF/WebP plus fallback) and metadata.
6. Public delivery uses CDN URLs; originals remain private unless explicitly approved.
7. Media usage links prevent deleting an asset still used by published content.

## 9. Localization

- Supported locale registry initially contains `en` and `ar` with direction and formatting metadata.
- Canonical public paths are locale-prefixed (`/en/...`, `/ar/...`).
- Slugs are stored per translation; an alias/redirect preserves old URLs after slug changes.
- Server and client use the same locale resolver. Direction is set on the root `<html>` element.
- Content fallback is an editorial decision shown in admin. Public pages should not silently publish the other language when a required translation is missing.
- Dates and numbers use `Intl`; stored timestamps remain UTC.

## 10. State ownership

- URL: filters, search, sort, pagination, and selected locale where shareability matters.
- TanStack Query: all API-derived server state and mutations.
- React local state: field/UI interactions local to a component.
- Zustand: only cross-feature ephemeral state such as admin sidebar behavior, media picker state, and draft preview coordination.
- PostgreSQL: business truth. Redis is never the sole durable store.

## 11. Error and observability model

- Frontend error boundaries cover route and feature failures; forms surface field-level issues and preserve safe input.
- API errors are typed; unexpected errors are logged with request ID and returned as generic responses.
- Structured logs redact tokens, passwords, cookie values, SMTP credentials, and message contents where not needed.
- Metrics include request latency/error rate, SSR latency, database pool health, job failures, sign-in anomalies, and form abuse.
- Error tracking separates frontend and backend releases and excludes sensitive payloads.
- Health endpoints distinguish liveness from dependency readiness.

## 12. Key decisions and trade-offs

| Decision | Rationale | Trade-off |
| --- | --- | --- |
| Vite SSR instead of static prerender-only | CMS updates become immediately indexable and product pages can be dynamic | Requires a web runtime, cache strategy, and SSR-safe components |
| Same-origin API proxy | Stronger cookie/CORS posture and simpler browser configuration | Web proxy becomes part of the request path |
| Typed sections | Safe, consistent, bilingual authoring and predictable rendering | Less arbitrary than an unrestricted page builder |
| Translation tables | Enforceable locale uniqueness and queryable content | More joins than JSON-only translation storage |
| Signed direct uploads | API avoids handling large file bodies | Finalization and orphan cleanup are required |
| Redis in production | Reliable distributed throttling, cache, and jobs | Adds an infrastructure dependency |

## 13. Deferred choices

- Cloud provider, deployment region, storage vendor, SMTP provider, analytics provider, consent platform, and monitoring vendor.
- Exact design colors derived from the missing logo.
- Whether Content Managers may publish directly or require review.
- Whether quote/inquiry deletion is permanent after retention expiry or archive-only.

These choices do not alter the core domain model and can be resolved before their implementation stage.
