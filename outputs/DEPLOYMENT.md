# AL-AIBTIKAR — Deployment Architecture and Runbook Plan

## 1. Recommended production topology

```mermaid
flowchart TB
    DNS[DNS] --> EDGE[CDN / WAF / TLS]
    EDGE --> WEB[Web Service: React Vite SSR]
    EDGE -->|/api/*| API[API Service: Express]
    WEB --> API
    API --> DB[(Managed PostgreSQL)]
    API --> CACHE[(Managed Redis)]
    API --> STORE[(S3-compatible Storage)]
    STORE --> CDN[Image CDN]
    API --> SMTP[SMTP / Transactional Email]
    WEB --> MON[Logs / Metrics / Errors]
    API --> MON
    WORKER[Background Worker] --> DB
    WORKER --> CACHE
    WORKER --> STORE
    WORKER --> SMTP
```

The provider remains vendor-neutral until hosting region, budget, support, and existing accounts are known. Required capabilities are container/Node hosting, managed PostgreSQL, managed Redis, S3-compatible storage, TLS/custom domain, secret management, logs/metrics, and scheduled/background work.

The required PostgreSQL/Express architecture should use a conventional Node deployment rather than a static-only site host. Public requests remain same-origin at the edge even though web and API are separate services.

## 2. Environments

| Environment | Purpose | Data policy |
| --- | --- | --- |
| Local | Development and automated tests | Synthetic development data only |
| Test/CI | Disposable migration and test execution | Generated per run, destroyed afterward |
| Staging | Release candidate, content review, integration tests | Non-production accounts/data; authenticated and noindex |
| Production | Public website and live administration | Real data with restricted access and retention/backups |

Environment databases, storage buckets/prefixes, credentials, cookies, email recipients, and analytics properties are isolated. Production data is not copied to lower environments unless irreversibly sanitized and explicitly approved.

## 3. Deployable units

- `web`: SSR Node service plus static client assets.
- `api`: Express REST service.
- `worker`: same backend codebase with a job-processing entry point for mail, media processing, cache invalidation, and cleanup.
- `migration`: one-shot release job using a database migration role.

Services are built from pinned lockfile dependencies into minimal, non-root container images. Runtime images exclude source maps/secrets unless secure error tracking requires protected source map upload.

## 4. Configuration inventory

Names are indicative; exact validation is defined in Stage 2.

### Shared/public

- Application environment and trusted public origin.
- Default/supported locales and timezone.
- API internal URL and public same-origin prefix.
- Release identifier and observability endpoints.

### API/worker secrets

- PostgreSQL connection and migration connection.
- Redis connection.
- Access-token signing keys and session/CSRF/encryption keys.
- Object-storage endpoint, bucket, region, access credentials, and CDN base URL.
- SMTP host/port/user/password/from/reply-to.
- Optional anti-spam, analytics management, and error-tracking credentials.

Every value is typed and validated at startup. Public frontend configuration is explicitly selected; server secrets are never serialized into the client bundle.

## 5. CI pipeline

For each proposed change:

1. Install exactly from lockfile.
2. Run formatting check, lint, and TypeScript checks.
3. Generate Prisma client and validate schema.
4. Apply migrations to a disposable PostgreSQL database.
5. Run frontend unit/component tests and API unit/integration tests.
6. Build web, API, and worker artifacts.
7. Run dependency, secret, and container scans.
8. For release candidates, deploy staging and run Playwright smoke/end-to-end journeys.

Production promotion uses the already-tested immutable artifacts rather than rebuilding from different source.

## 6. Release sequence

1. Confirm change approval, maintenance impact, backups, and rollback owner.
2. Create/verify a recent database backup when schema/data risk warrants it.
3. Run backward-compatible expand migrations as a controlled job.
4. Deploy API/worker compatible with old and new schema.
5. Deploy web and purge only affected edge assets/routes.
6. Run production smoke tests: home/product SSR, localized metadata, sign-in, authorized API, inquiry/quote acceptance using designated test records, media delivery, and email queue health.
7. Monitor errors, latency, database health, queues, and business submission failures during the observation window.
8. Complete data backfill and later contract migration in a separate release when necessary.

## 7. Database migrations

- Prisma migration SQL is reviewed and tested against representative volume before production.
- Destructive column/table changes do not share a release with the code that stops using them.
- Long-running indexes use PostgreSQL-safe online approaches where supported and may be maintained outside a single transaction.
- Backfills are restartable, observable, and rate-limited.
- Runtime application credentials cannot run migrations.

## 8. Backups and recovery

- Managed PostgreSQL automated encrypted backups plus point-in-time recovery where available.
- Object storage versioning/lifecycle for originals and protection against accidental deletion.
- Configuration/secret inventory and infrastructure definitions are backed up without exposing secret values.
- Proposed starting targets, subject to business approval:
  - Recovery point objective: 15 minutes for database changes.
  - Recovery time objective: 4 hours for core public/admin service.
  - Daily backups retained 30 days; longer monthly retention based on legal/business need.
- A restore drill to an isolated environment is completed before launch and periodically afterward. Backup success alone is insufficient without restore verification.

## 9. Domain, TLS, and caching

- Canonical HTTPS host is selected once; alternate host variants permanently redirect to it.
- TLS is automated and monitored for expiry. HSTS is enabled only after subdomain review.
- Fingerprinted static assets use long immutable caching.
- Public SSR pages use short edge caching plus stale-while-revalidate and targeted purge on publish.
- Admin/auth/API-personalized responses use private/no-store policy.
- Sitemap/robots have bounded caching and are purged on relevant settings/content changes.

## 10. Media delivery

- Originals are private. Public optimized variants use immutable versioned keys.
- CDN sets correct content type, length, cache, and content-disposition headers.
- Upload and processing failures are observable and retryable; rejected files never become public.
- Lifecycle jobs remove abandoned pending uploads and superseded variants after a safe retention period.

## 11. Email delivery

- Production uses authenticated SMTP/transactional email with SPF, DKIM, and DMARC configured for the chosen domain/provider.
- In staging, recipients are allow-listed or captured to prevent accidental external mail.
- Submission storage succeeds independently of notification delivery; mail is queued and retried with bounded backoff.
- Templates are localized, sanitized, versioned, and tested. Message bodies and personal data are not written to routine logs.

## 12. Monitoring and alerting

Minimum dashboards/alerts:

- Web/API availability, latency, 4xx/5xx rate, and SSR failures.
- Database connections, storage, slow queries, replication/backup health.
- Redis/job depth, retries, dead-letter events, and notification failures.
- Authentication anomalies, rate-limit spikes, media rejection, and export activity.
- Error tracking by release with source map protection.
- Synthetic checks for home, representative product, sitemap, sign-in page, and API readiness.

Alert routing and escalation owner must be supplied before launch.

## 13. Rollback and maintenance

- Application rollback redeploys the last known-good immutable artifact.
- Database changes are forward-fixed by default; rollback SQL is used only when proven safe.
- Feature flags/settings may disable forms, uploads, analytics, or selected sections independently.
- Maintenance mode is enforced at the web edge/app, permits authorized admin access, returns appropriate status, and never masks API/database migration failures.

## 14. Production launch checklist

### Application

- Approved English/Arabic content and media are published; development seeds are absent.
- All required journeys and permission roles pass against release artifacts.
- Public SSR, metadata, structured data, sitemap, robots, redirects, 404, and canonical host are verified.
- Accessibility, responsive behavior, and performance budgets are reviewed.

### Security

- Secure cookies, CSRF, rate limits, CSP/security headers, allowed origins, and upload policies are verified.
- Default credentials are absent; first Super Admin is provisioned securely; unused sessions are revoked.
- Secrets, storage/database network access, backup encryption, and audit logging are verified.

### Infrastructure

- Domain/DNS/TLS, managed services, scaling limits, health checks, logs, metrics, alerts, and cost budgets are configured.
- Migrations and a restore drill succeed; rollback owner and incident contacts are confirmed.
- SMTP authentication/domain records and safe notification recipients are validated.

### Operations

- Content/admin guide, architecture/API/deployment docs, retention policy, support ownership, and incident runbooks are delivered.
- Search engine property ownership and sitemap submission are completed only after production verification.

## 15. Required deployment decisions

- Hosting provider and region, expected traffic/catalog size, availability target, and monthly budget.
- Primary domain and DNS controller.
- PostgreSQL, Redis, object storage/CDN, SMTP, monitoring, and error-tracking providers.
- Backup retention/RPO/RTO and responsible operator.
- Whether deployment is managed by the company, developer, or hosting partner.

No infrastructure should be provisioned until these decisions and Stage 8 are approved.
