# AL-AIBTIKAR — Frontend and Component Structure

## 1. Design principles

- The public site is a narrative B2B surface: credible produce imagery, clear trade capabilities, scannable product discovery, and a direct inquiry path.
- The admin is a working surface: core data and actions appear immediately, with compact, responsive layouts and no marketing hero.
- Components are driven by domain content and semantic tokens, not one-off colors or hardcoded strings.
- Arabic is designed at component level, not added as a late CSS override.
- Motion clarifies hierarchy and state; it never blocks input or hides content from SSR.

## 2. Preliminary brand system

The logo file was not attached, so exact sampling is deferred. The following palette is a proposed starting point and must be adjusted after the approved logo is supplied.

| Token | Preliminary value | Use |
| --- | --- | --- |
| `brand.green` | `#1E7246` | Primary actions, links, active states |
| `brand.greenDark` | `#103D2A` | Headings, header/footer, high contrast |
| `brand.orange` | `#E8792E` | Important accents and inquiry CTA |
| `surface.canvas` | `#FFFFFF` | Primary canvas |
| `surface.soft` | `#F4F3EC` | Alternating sections and quiet panels |
| `text.primary` | `#23322C` | Body text |
| `text.muted` | `#63716B` | Supporting text |
| `border.subtle` | `#DDE4DF` | Dividers and control boundaries |

Semantic success/warning/error/info colors are separate accessibility tokens and are not repurposed brand colors. Contrast is tested against WCAG 2.2 AA.

### Typography

- Latin: a self-hosted contemporary sans such as Manrope, subject to licensing and final visual review.
- Arabic: a self-hosted Arabic family such as Noto Sans Arabic, selected for readable business copy and compatible weight range.
- Headings use a restrained responsive scale; Arabic line-height is independently tuned.
- Body copy targets comfortable 60–75 character lines on editorial pages.

### Shape and spacing

- 4px base spacing scale with named layout steps.
- Moderate radii: controls and cards use 8–14px, not uniformly pill-shaped UI.
- Shadows are sparse; structure comes primarily from spacing, color, borders, and imagery.
- Content width is constrained, while selected hero/media bands may span the viewport.

## 3. Route structure

Canonical public routes are locale-prefixed:

```text
/:locale                         Home
/:locale/about                   About
/:locale/products                Catalog
/:locale/products/:slug          Product details
/:locale/import-export           Import & Export
/:locale/quality                 Quality
/:locale/contact                 Contact
/:locale/request-quote           Request a Quote
/:locale/privacy                 Privacy
/:locale/*                       Localized 404
/admin/login                     Admin login
/admin/dashboard                 Overview
/admin/products                  Products
/admin/products/new              Create product
/admin/products/:id              Edit product
/admin/categories                Categories
/admin/pages                     Pages and sections
/admin/services                  Services
/admin/media                     Media library
/admin/seo                       SEO overview
/admin/seo/redirects             Redirects
/admin/inquiries                 Contact inquiries
/admin/quotes                    Quote requests
/admin/users                     Users
/admin/roles                     Roles and permissions
/admin/settings                  Settings
/admin/activity-logs             Activity logs
```

Unprefixed public routes redirect to the configured default locale. `/products/:slug` remains a compatibility redirect to the corresponding localized canonical route.

## 4. Public component hierarchy

```text
PublicApp
└─ LocaleBoundary
   ├─ MetadataBoundary
   ├─ PublicHeader
   │  ├─ BrandLogo
   │  ├─ DesktopNavigation
   │  ├─ LanguageSwitcher
   │  ├─ QuoteButton
   │  └─ MobileNavigationDrawer
   ├─ RouteOutlet
   │  ├─ HomePage
   │  │  └─ CmsSectionRenderer[]
   │  ├─ AboutPage
   │  ├─ ProductCatalogPage
   │  ├─ ProductDetailPage
   │  ├─ ImportExportPage
   │  ├─ QualityPage
   │  ├─ ContactPage
   │  ├─ QuotePage
   │  └─ PrivacyPage
   ├─ InquiryBand
   └─ PublicFooter
```

### CMS section registry

Each section type has a Zod contract, editor, preview, and renderer:

- `hero`: background/foreground media, eyebrow, heading, copy, two approved links.
- `aboutPreview`: media, copy, highlights, page link.
- `activities`: selected service IDs and presentation variant.
- `featuredProducts`: explicit product IDs or an approved featured query.
- `values`: localized value items with optional icon keys.
- `tradeSplit`: import/export narrative with supporting media.
- `markets`: selected country IDs, map/list variant, supporting copy.
- `qualitySteps`: ordered editorial steps without certification claims.
- `contentSplit`: reusable image/text layout.
- `stats`: disabled by default and publishable only with verified values/source notes.
- `cta`: heading, copy, and approved internal/external action.

The renderer uses a closed mapping. It never evaluates component names, scripts, or raw HTML from the database.

### Catalog components

- `CatalogToolbar`: search, category, availability, sort, results summary.
- `FilterDrawer`: mobile-accessible filters with apply/reset semantics.
- `ProductGrid` and `ProductCard`: responsive, semantic list and article cards.
- `CatalogPagination` or `LoadMore`: selected after scale/SEO review; paginated canonical pages are preferred for crawlability.
- `ProductGallery`: responsive image sizes, thumbnail keyboard control, optional zoom.
- `ProductFacts`: origin, availability, packaging, storage; empty fields omitted.
- `SpecificationList`, `RelatedProducts`, and `ProductQuoteCTA`.

### Form components

- `ContactForm` and `QuoteRequestForm` are domain forms composed from shared fields.
- `FormField`, `Input`, `TextArea`, `Select`, `PhoneInput`, `SubmitButton`, `FieldError`, `FormSummary`, and `SubmissionResult`.
- Labels remain visible; placeholders are hints, not labels.
- Server field errors map to exact inputs; general errors appear in an announced summary.
- Draft values survive recoverable network failures but are not stored longer than needed.

## 5. Admin component hierarchy

```text
AdminApp
└─ SessionBoundary
   └─ PermissionBoundary
      └─ AdminShell
         ├─ AdminSidebar
         ├─ AdminTopbar
         ├─ Breadcrumbs
         ├─ RouteOutlet
         │  ├─ DashboardModule
         │  ├─ ProductModule
         │  ├─ CategoryModule
         │  ├─ PageBuilderModule
         │  ├─ MediaModule
         │  ├─ SeoModule
         │  ├─ InquiryModule
         │  ├─ QuoteModule
         │  ├─ UserRoleModule
         │  ├─ SettingsModule
         │  └─ ActivityModule
         └─ NotificationRegion
```

### Reusable admin patterns

- `DataTable`: server-driven search/filter/sort/pagination with column preferences when justified.
- `ResourceHeader`: title, status, primary action, breadcrumbs.
- `EditorLayout`: main form plus sticky publish/validation rail on wide screens; stacked on mobile.
- `LocalizedFields`: English/Arabic tabs with completeness badges and direction-aware inputs.
- `StatusBadge`, `PublicationActions`, `ConfirmDialog`, `UnsavedChangesGuard`.
- `MediaPicker`, `MediaUploader`, `MediaDetails`, `UsageList`.
- `SectionList`, `SectionEditor`, `SectionPreview`, `SectionReorder`.
- `SeoEditor` and `SeoChecklist`.
- `PermissionGate`: hides/disables unauthorized UI for clarity, while the API remains authoritative.
- `EmptyState`, `ErrorState`, `LoadingSkeleton`, `RetryPanel`, and `OfflineBanner`.

Dashboard charts use only meaningful real aggregates. If traffic analytics is not connected, the UI shows a configuration state rather than sample charts.

## 6. Feature folder contract

```text
features/products/
├─ api/
│  ├─ queries.ts
│  └─ mutations.ts
├─ components/
├─ hooks/
├─ pages/
├─ schemas/
├─ types/
├─ utils/
└─ index.ts
```

- Feature public exports are explicit through `index.ts`.
- A feature may use shared UI/lib code; shared layers must not import feature implementations.
- API functions know transport details; page/components consume typed query/mutation hooks.
- Business rules that protect data live on the API even when duplicated for instant client feedback.

## 7. Layout and responsive behavior

- Breakpoints are content-driven and centralized in Tailwind tokens.
- Header navigation becomes an accessible modal/drawer with focus containment and Escape close.
- Product grid progresses from one to two to three/four columns based on actual card minimum width.
- Admin sidebar collapses to a drawer; tables switch to prioritized columns or record cards rather than horizontal overflow when practical.
- Editor action bars remain reachable without covering fields.
- Touch targets are at least 44×44 CSS pixels where possible.
- RTL flips directional layout/iconography only where meaning is directional; product imagery and universal controls are not mirrored indiscriminately.

## 8. Motion system

- Route transition: short opacity/translate transition after content is ready.
- Hero: staggered text and image reveal that does not affect initial semantic HTML.
- Section reveal: Intersection Observer with one-time, low-distance motion.
- Product cards: restrained stagger and media scale on pointer-capable devices.
- Counters are used only for verified statistics and display final values immediately under reduced motion.
- `prefers-reduced-motion: reduce` disables parallax, smooth scrolling, counters, and nonessential transforms.
- Animations use opacity/transform and are budgeted to avoid layout shift and main-thread contention.

## 9. Accessibility baseline

- WCAG 2.2 AA target, semantic landmarks, one logical `h1`, consistent heading order.
- Skip link, visible focus, full keyboard operation, labeled controls, meaningful image alt text.
- Modals/drawers manage focus and restore it on close.
- Status changes use appropriate live regions without excessive announcements.
- Errors are not communicated by color alone.
- Language and direction are set at page and localized-fragment level.
- Automated checks are supplemented with keyboard, zoom, screen-reader spot checks, and Arabic visual review.

## 10. Component testing priorities

- Locale/direction switching and localized routing.
- Catalog filters synchronized with the URL.
- Empty optional product fields.
- Contact/quote validation and server-error mapping.
- Permission-based admin actions.
- Unsaved-change and destructive confirmation flows.
- Page section schema/renderer compatibility.
- Media dependency blocking.
- Reduced-motion behavior and keyboard navigation.
