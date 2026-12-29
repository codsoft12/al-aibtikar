# AL-AIBTIKAR — REST API Plan

## 1. Contract conventions

- Base path: `/api/v1`.
- JSON uses camelCase; database naming does not leak into the API.
- Success: `{ "data": ..., "meta": ... }` where metadata is relevant.
- Error: `{ "error": { "code", "message", "fieldErrors", "requestId", "retryAfter" } }`.
- Dates are ISO 8601 UTC strings. IDs are UUIDs. Locale is `en` or `ar` initially.
- Public list endpoints accept bounded `limit`; admin lists accept pagination, sort, search, and allow-listed filters.
- Responses include safe caching headers and `ETag` where useful.
- All mutating requests accept an idempotency key when retries could duplicate a record.
- State-changing authenticated requests require a CSRF header tied to the session.
- The final OpenAPI 3.1 document is generated from Stage 3 route schemas.

## 2. Common query parameters

| Name | Purpose |
| --- | --- |
| `locale` | Requested content locale; public localized routes normally set this server-side |
| `cursor`, `limit` | Cursor pagination |
| `page`, `pageSize` | Bounded offset pagination in admin tables |
| `search` | Normalized text search |
| `sort` | Allow-listed sort key with direction |
| `status` | Allow-listed workflow/publication status filter |
| `include` | Explicit related-resource projection; never arbitrary ORM expansion |

## 3. System and public content

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| GET | `/health/live` | No | Process liveness |
| GET | `/health/ready` | Internal | Dependency readiness |
| GET | `/public/bootstrap` | No | Public-safe settings, locales, navigation, footer, and feature flags |
| GET | `/public/pages/:slug` | No | Published localized page and typed sections |
| GET | `/public/services` | No | Published localized services |
| GET | `/public/countries` | No | Published markets/origins filtered by allowed purpose |

`/public/bootstrap` is strictly allow-listed; SMTP, security, internal IDs, and unpublished values are never returned.

## 4. Public catalog

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| GET | `/public/categories` | No | Published category list/tree |
| GET | `/public/categories/:slug` | No | Category detail and SEO data |
| GET | `/public/products` | No | Published catalog with search, category, availability, featured, sort, and pagination |
| GET | `/public/products/:slug` | No | Product detail, media, specs, packaging, SEO, and related products |

Public product responses omit empty optional fields and unpublished relationships. Related-product selection is deterministic and based on shared categories plus admin ordering, not invented popularity.

## 5. Public submissions

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| POST | `/public/inquiries` | No | Validate, anti-spam check, store contact inquiry, queue notification |
| POST | `/public/quote-requests` | No | Validate, store quote request, queue notification |

Controls include tight payload limits, rate limits by privacy-preserving network key, hidden-field/time-trap checks, idempotency, optional challenge provider, and no account enumeration. Success responses do not expose internal workflow data.

## 6. Authentication

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| GET | `/auth/csrf` | Session optional | Issue/refresh CSRF token |
| POST | `/auth/login` | No | Authenticate, create session, set secure cookies |
| POST | `/auth/refresh` | Refresh cookie | Rotate session token and issue access cookie |
| POST | `/auth/logout` | Session | Revoke current session and clear cookies |
| POST | `/auth/logout-all` | Session | Revoke all sessions for current user |
| GET | `/auth/me` | Session | Current user, effective roles, and permissions |
| POST | `/auth/forgot-password` | No | Queue generic recovery response |
| POST | `/auth/reset-password` | Reset token | Consume token, set password, revoke sessions |
| GET | `/auth/sessions` | Session | List current user's safe session metadata |
| DELETE | `/auth/sessions/:id` | Session | Revoke one owned session |

Login and recovery have dedicated rate-limit policies. Cookie paths, domains, same-site mode, and expiration are centrally configured and production-validated.

## 7. Admin dashboard

| Method | Path | Permission | Purpose |
| --- | --- | --- | --- |
| GET | `/admin/dashboard/summary` | `dashboard.read` | Real catalog/inquiry/quote counts and recent activity |
| GET | `/admin/dashboard/trends` | `dashboard.read` | Bounded operational trends; analytics only when configured |

## 8. Products

| Method | Path | Permission | Purpose |
| --- | --- | --- | --- |
| GET | `/admin/products` | `products.read` | Search/filter/paginate products |
| POST | `/admin/products` | `products.create` | Create draft with translations |
| GET | `/admin/products/:id` | `products.read` | Full editable product |
| PATCH | `/admin/products/:id` | `products.update` | Update fields/translations with version check |
| DELETE | `/admin/products/:id` | `products.delete` | Soft-delete after dependency checks |
| POST | `/admin/products/:id/publish` | `products.publish` | Validate and publish transactionally |
| POST | `/admin/products/:id/unpublish` | `products.publish` | Return to draft and invalidate caches |
| POST | `/admin/products/:id/restore` | `products.restore` | Restore a soft-deleted record |
| PUT | `/admin/products/:id/categories` | `products.update` | Replace category assignment transactionally |
| PUT | `/admin/products/:id/images` | `products.update` | Assign/reorder gallery and primary image |
| GET | `/admin/products/:id/revisions` | `products.read` | Revision history |
| POST | `/admin/products/:id/revisions/:revisionId/restore` | `products.update` | Restore revision as a new draft version |

## 9. Categories and countries

| Method | Path | Permission | Purpose |
| --- | --- | --- | --- |
| GET/POST | `/admin/categories` | `categories.read/create` | List/create categories |
| GET/PATCH/DELETE | `/admin/categories/:id` | Relevant category permission | Read/update/delete with dependency protection |
| POST | `/admin/categories/:id/publish` | `categories.publish` | Publish validated category |
| POST | `/admin/categories/:id/reassign-and-delete` | `categories.delete` | Atomic product reassignment and deletion |
| PUT | `/admin/categories/reorder` | `categories.update` | Validated ordering |
| GET/POST | `/admin/countries` | `markets.read/create` | List/create market/origin records |
| GET/PATCH/DELETE | `/admin/countries/:id` | Relevant market permission | Manage country record and translations |

## 10. Pages, sections, services, and navigation

| Method | Path | Permission | Purpose |
| --- | --- | --- | --- |
| GET/POST | `/admin/pages` | `pages.read/create` | List/create pages |
| GET/PATCH/DELETE | `/admin/pages/:id` | Relevant page permission | Manage page identity and translation |
| POST | `/admin/pages/:id/publish` | `pages.publish` | Validate sections/SEO and publish |
| POST | `/admin/pages/:id/preview-token` | `pages.preview` | Short-lived read-only draft preview token |
| POST | `/admin/pages/:id/sections` | `pages.update` | Add typed section |
| PATCH/DELETE | `/admin/pages/:id/sections/:sectionId` | `pages.update` | Update/remove typed section |
| PUT | `/admin/pages/:id/sections/reorder` | `pages.update` | Atomic section ordering |
| GET/POST | `/admin/services` | `services.read/create` | List/create services |
| GET/PATCH/DELETE | `/admin/services/:id` | Relevant service permission | Manage service |
| GET/POST | `/admin/navigation` | `navigation.read/update` | Read/create navigation items |
| PATCH/DELETE | `/admin/navigation/:id` | `navigation.update` | Update/delete navigation item |
| PUT | `/admin/navigation/reorder` | `navigation.update` | Reorder per location and parent |

## 11. Media

| Method | Path | Permission | Purpose |
| --- | --- | --- | --- |
| GET | `/admin/media` | `media.read` | Search/filter media |
| POST | `/admin/media/upload-intents` | `media.create` | Validate and return signed upload operation |
| POST | `/admin/media/:id/finalize` | `media.create` | Verify uploaded object and queue processing |
| GET | `/admin/media/:id` | `media.read` | Details, variants, metadata, usages |
| PATCH | `/admin/media/:id` | `media.update` | Update localized alt/title/description |
| POST | `/admin/media/:id/replace` | `media.update` | Replace binary while preserving controlled references/versioning |
| DELETE | `/admin/media/:id` | `media.delete` | Delete only when policy/usages permit |
| GET | `/admin/media/:id/usages` | `media.read` | Show dependency locations |

## 12. SEO and redirects

| Method | Path | Permission | Purpose |
| --- | --- | --- | --- |
| GET/PATCH | `/admin/seo/global` | `seo.read/update` | Global defaults, organization data, robots/sitemap controls |
| GET/PATCH | `/admin/seo/pages/:pageId` | `seo.read/update` | Per-page localized metadata |
| GET/PATCH | `/admin/seo/products/:productId` | `seo.read/update` | Per-product localized metadata |
| GET/PATCH | `/admin/seo/categories/:categoryId` | `seo.read/update` | Per-category localized metadata |
| GET | `/admin/seo/issues` | `seo.read` | Paginated validation indicators with filters |
| GET/POST | `/admin/redirects` | `redirects.read/create` | List/create redirects |
| PATCH/DELETE | `/admin/redirects/:id` | `redirects.update/delete` | Manage redirects with loop validation |

The web service serves localized sitemap indexes, sitemap pages, and robots content from approved SEO configuration rather than exposing admin endpoints.

## 13. Inquiries and quotes

| Method | Path | Permission | Purpose |
| --- | --- | --- | --- |
| GET | `/admin/inquiries` | `inquiries.read` | Search/filter/paginate |
| GET | `/admin/inquiries/:id` | `inquiries.read` | Detail and internal notes |
| PATCH | `/admin/inquiries/:id/status` | `inquiries.update` | Transition status using allowed workflow |
| POST | `/admin/inquiries/:id/notes` | `inquiries.update` | Add internal note |
| DELETE | `/admin/inquiries/:id` | `inquiries.delete` | Archive/delete under retention policy |
| POST | `/admin/inquiries/export` | `inquiries.export` | Queue/stream audited CSV export |
| GET | `/admin/quote-requests` | `quotes.read` | Search/filter/paginate |
| GET | `/admin/quote-requests/:id` | `quotes.read` | Detail and internal notes |
| PATCH | `/admin/quote-requests/:id/status` | `quotes.update` | Transition status |
| POST | `/admin/quote-requests/:id/notes` | `quotes.update` | Add internal note |
| DELETE | `/admin/quote-requests/:id` | `quotes.delete` | Archive/delete under retention policy |
| POST | `/admin/quote-requests/export` | `quotes.export` | Queue/stream audited CSV export |

Exports prevent spreadsheet formula injection, honor filters and permissions, and are audit logged.

## 14. Users, roles, settings, and activity

| Method | Path | Permission | Purpose |
| --- | --- | --- | --- |
| GET/POST | `/admin/users` | `users.read/create` | List/invite or create users |
| GET/PATCH | `/admin/users/:id` | `users.read/update` | Read/update safe profile and status |
| PUT | `/admin/users/:id/roles` | `users.roles.manage` | Replace role assignments |
| POST | `/admin/users/:id/revoke-sessions` | `users.sessions.manage` | Revoke all sessions |
| GET/POST | `/admin/roles` | `roles.read/create` | List/create roles |
| GET/PATCH/DELETE | `/admin/roles/:id` | Relevant role permission | Manage non-protected roles |
| PUT | `/admin/roles/:id/permissions` | `roles.permissions.manage` | Replace permission grants |
| GET | `/admin/permissions` | `roles.read` | Permission catalog |
| GET/PATCH | `/admin/settings/:group` | Group-specific permission | Read/update allow-listed settings group |
| POST | `/admin/settings/email/test` | `settings.email.manage` | Send audited configuration test |
| GET | `/admin/activity-logs` | `activity.read` | Filtered, read-only activity log |
| GET | `/admin/activity-logs/:id` | `activity.read` | Redacted event details |

Sensitive settings are write-only or masked and never returned after submission.

## 15. Status codes and important errors

- `200/201/204`: successful read/create/no-content.
- `400`: malformed input; `VALIDATION_ERROR` for field issues.
- `401`: absent/expired session; `SESSION_EXPIRED` can trigger one safe refresh attempt.
- `403`: valid session without permission or CSRF failure.
- `404`: record or public slug not found; unpublished records are also 404 publicly.
- `409`: unique conflict, stale version, dependency conflict, or invalid workflow transition.
- `413/415/422`: oversized upload, unsupported media, or semantically invalid content.
- `429`: rate limit with `Retry-After`.
- `500/503`: generic server/dependency failure with request ID; no stack trace.

## 16. Compatibility and lifecycle

- Breaking contract changes require `/v2` or a documented migration period.
- Additive fields are preferred; clients ignore unknown fields.
- Deprecated fields are logged, documented, and removed only after consumers migrate.
- OpenAPI contract, generated client types, database schema, and implementation tests must agree before Stage 3 is approved.
