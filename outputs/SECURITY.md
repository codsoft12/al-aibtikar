# AL-AIBTIKAR — Security Architecture

## 1. Security goals

- Protect administrative accounts, sessions, unpublished content, personal inquiries, quote requests, and infrastructure credentials.
- Make authorization server-enforced, auditable, and least-privilege.
- Limit automated abuse without blocking legitimate international buyers.
- Fail safely without exposing stack traces, database structure, token material, or configuration.

This is a defense-in-depth baseline, not a claim of absolute security. Controls will be threat-modeled and tested again during implementation.

## 2. Principal threats

| Threat | Primary controls |
| --- | --- |
| Credential stuffing / brute force | Rate limits, progressive delay, safe lockout, strong password policy, alerts, optional MFA roadmap |
| Session theft/replay | TLS, HttpOnly/Secure cookies, short access lifetime, rotated hashed refresh tokens, reuse detection, revocation |
| CSRF | Same-origin deployment, SameSite cookies, CSRF token/header, Origin/Referer validation for mutations |
| XSS / unsafe CMS content | Structured sections, server-side sanitization, output escaping, CSP, no arbitrary scripts |
| Broken access control | Deny-by-default permission middleware plus service-level policy checks and tests |
| SQL injection | Prisma parameterization, no raw queries without reviewed bindings, input validation |
| Malicious file upload | Signed scoped uploads, size/type/signature checks, private quarantine, malware/image processing, safe filenames |
| Spam / form flooding | Payload limits, rate limits, time traps, idempotency, optional privacy-aware challenge, queue isolation |
| Data exposure through logs/exports | Redaction, permission checks, export hardening, audit events, retention policy |
| SSRF / open redirect | URL allow-lists, blocked private address ranges where fetches exist, internal redirect-only defaults |
| Supply-chain compromise | Lockfile, dependency review, vulnerability/license scanning, protected CI and minimal images |

## 3. Authentication controls

- Passwords use Argon2id with deployment-tested memory/time cost and unique salts.
- Password policy favors minimum length and breached-password screening over brittle composition rules. Maximum length and request-size limits prevent hashing denial of service.
- Login response is generic for unknown account, wrong password, disabled account, and recovery requests where enumeration is possible.
- Access tokens are short-lived and restricted to the application audience/issuer; refresh tokens are opaque random values.
- Only token hashes are stored. Refresh rotation and family reuse detection revoke compromised sessions.
- Cookies use `HttpOnly`, `Secure`, explicit `Path`, host-only domain where possible, and an approved SameSite mode.
- Password change/reset revokes existing sessions by default and records an activity event.
- Reset links are single-use, short-lived, and excluded from logs/referrers; reset pages set restrictive referrer policy.
- Sensitive actions can require recent authentication. MFA is not mandated by the brief but the session model leaves room to add TOTP/passkeys later.

## 4. Authorization and tenant boundary

- This is a single-organization system; no multi-tenant assumptions are introduced.
- Every protected route declares a named permission. Missing declaration fails closed during review/testing.
- Services re-check permission and record state for publish/delete/user/security-setting operations.
- The client permission gate is usability only and is never trusted.
- Super Admin-only operations include security settings, role/permission administration, secret replacement, and protected system-role changes.
- A user cannot elevate their own role unless explicitly authorized by a stronger permission and policy.

## 5. CSRF, CORS, and browser policy

- Production browser traffic uses the same public origin with `/api` reverse proxying; CORS is disabled by default for browsers.
- If a separate trusted origin is later required, allowed origins are exact, credentials are explicit, and wildcard origin is forbidden.
- State-changing requests require a CSRF token supplied in a custom header and tied to the session, plus Origin validation.
- JSON-only mutation content types and preflight behavior add friction but do not replace CSRF tokens.
- Public contact/quote endpoints do not require CSRF when designed as unauthenticated submissions, but use Origin signals, rate limiting, anti-automation, and idempotency.

## 6. Input, output, and content safety

- Zod schemas constrain types, lengths, enum values, nested depth, and unknown keys at the API boundary.
- Output DTOs use explicit selection; Prisma records are never returned wholesale.
- React escapes text by default. Any rich text passes a server-side allow-list sanitizer and a safe renderer.
- CMS links allow only approved protocols. External links receive safe `rel` values.
- JSON-LD is generated from typed data and safely serialized to prevent script termination injection.
- CSV exports prefix or neutralize formula-leading values and use an audited, permission-checked route.
- Error messages distinguish user-correctable fields without revealing internals.

## 7. Upload and media safety

- Upload intents restrict object key, maximum bytes, MIME, extension, checksum, expiration, and authenticated user.
- Storage starts private in a quarantine prefix. Public URLs are issued only for processed `READY` variants.
- Server verifies magic bytes and decodes/re-encodes images; it does not trust filename or browser MIME.
- SVG is rejected by default for general uploads or sanitized through a dedicated reviewed pipeline. Company-controlled logo SVG is handled separately.
- Documents use an explicit type allow-list and attachment disposition unless safe inline display is required.
- Image metadata that may reveal device/location is stripped from public variants.
- Orphaned pending uploads expire automatically. Media deletion verifies every usage and storage key scope.

## 8. HTTP and platform hardening

- TLS only; HSTS after domain/TLS verification.
- Security headers include a nonce/hash-based Content Security Policy, `X-Content-Type-Options: nosniff`, restrictive `Referrer-Policy`, frame protection through CSP, and a minimal `Permissions-Policy`.
- CSP allow-lists are expanded only for approved map/analytics providers and kept environment-specific.
- Express disables identifying headers, sets strict body/time limits, and trusts proxy headers only from known infrastructure.
- Compression, caching, and content negotiation are configured to avoid private-response leakage.
- Admin, auth, and personalized responses use `no-store`.

## 9. Rate limits and abuse protection

- Redis-backed distributed limits use separate policies for login, refresh, recovery, public forms, uploads, exports, and general API traffic.
- Keys combine privacy-preserving network identifiers with account/session context where appropriate.
- Limits return `429` and `Retry-After`; repeated abuse creates observable security events.
- Account lockouts are time-bounded and do not let attackers permanently deny access.
- Contact/quote form anti-spam starts with rate limits, validation, hidden field, minimum completion time, and content heuristics; a challenge service is introduced only if real abuse warrants it.

## 10. Secrets and configuration

- Source control contains `.env.example` with names and safe descriptions only.
- Production secrets live in the deployment secret manager, not the database, frontend bundle, container image, logs, or documentation.
- If dashboard-managed credentials are approved, the database stores encrypted values or secret references; the UI treats them as write-only.
- Environment validation refuses to boot production with default/weak secrets, insecure cookie mode, wildcard CORS, or missing encryption keys.
- Keys and credentials have owners, scopes, rotation dates, and revocation procedures.

## 11. Database and privacy

- Application and migration roles are separate; runtime cannot alter schema.
- Database connections require TLS and least privilege; production is not publicly reachable.
- Backups are encrypted and access logged.
- Personal data is limited to inquiry/quote/admin purposes. Retention periods and deletion/export procedures require company approval before production.
- IP addresses are avoided where possible or stored as keyed hashes/truncated prefixes appropriate to the security purpose.
- Internal notes and message content are excluded from analytics and routine logs.

## 12. Logging and audit

- Every request gets a request ID. Logs are structured and redacted.
- Activity logging covers authentication, content publish/unpublish, CRUD, exports, role changes, security settings, media deletion, and session revocation.
- Audit rows are append-only to the application role and capture actor, action, target, time, request ID, safe summary, and redacted changes.
- High-signal alerts include repeated login failures, refresh-token reuse, role elevation, secret changes, unusual exports, and job/storage failures.

## 13. Secure development and testing

- Type checking, linting, unit/integration tests, secret scan, dependency audit, and build run in CI.
- Authorization tests use a role/permission matrix and negative cases.
- Security tests cover CSRF, cookie flags, rate limits, token rotation/reuse, reset flows, IDOR, upload bypasses, XSS payloads, redirect loops, and formula injection.
- Production dependencies and container images are scanned; serious findings block release unless explicitly risk-accepted.
- Dynamic testing targets a controlled staging environment, never production data.

## 14. Incident readiness

- Runbooks cover credential leak, account compromise, spam attack, storage exposure, database incident, and bad deployment.
- Operators can revoke all sessions, rotate signing/encryption keys with a controlled compatibility window, disable public forms, and enter maintenance mode.
- Restore procedures and contact ownership are documented before launch.

## 15. Security decisions still required

- Whether MFA is mandatory for Super Admin at launch.
- Password minimum/maximum and session durations.
- Data retention for inquiries, quotes, activity logs, rejected uploads, and backups.
- Approved document upload types.
- Analytics/map/challenge providers and consent obligations.
- Security alert recipients and incident-response owner.
