# AL-AIBTIKAR — SEO Strategy

## 1. Objectives and limits

The SEO system will make verified bilingual company, service, market, and product content technically discoverable and shareable. It will not promise rankings, traffic, leads, or rich-result eligibility.

No certification, founding date, export volume, product origin, location, review, price, rating, or availability claim is emitted unless the company has supplied and approved it.

## 2. Rendering and indexability

- All public pages render meaningful HTML on the server through React + Vite SSR.
- Product and category content is fetched during SSR; a crawler does not need client JavaScript.
- Published CMS changes invalidate the affected CDN/SSR cache and sitemap entries without a frontend rebuild.
- Draft/preview, admin, search-result, filtered, and internal error pages are `noindex` as appropriate.
- Public API responses are not independently indexed.

## 3. URL and localization architecture

Canonical structure:

```text
/en/
/ar/
/en/products
/ar/products
/en/products/{english-slug}
/ar/products/{arabic-slug}
```

- Every indexable localized page is self-canonical.
- Paired pages include reciprocal `hreflang="en"`, `hreflang="ar"`, and `x-default` pointing to the configured default-language equivalent.
- Root and legacy unprefixed paths redirect to a stable default locale rather than creating duplicate indexable pages.
- Slug changes automatically propose a 301 redirect from the old localized path.
- Filter/search parameters are not canonicalized as separate pages unless a later approved landing-page strategy creates curated indexable categories.
- Pagination uses crawlable links and consistent canonical handling; infinite scroll, if added for UX, is an enhancement over paged URLs.

## 4. Metadata model

Every page, product, and category supports localized:

- SEO title and meta description.
- Canonical override restricted to approved same-site URLs unless a Super Admin explicitly allows otherwise.
- Robots directive from an allow-list.
- Open Graph title, description, image, locale, and alternate locale.
- X/Twitter card type, title, description, and image.
- Social images with minimum dimensions/aspect guidance and localized alt metadata.

Fallback order is explicit: entity SEO field → localized entity title/summary → approved global default. The dashboard shows the fallback source and warns before publishing weak/missing values.

## 5. Structured data

Generated JSON-LD is validated, escaped, and based on published data only:

- `Organization`: approved names, logo, URL, verified contact/social data.
- `WebSite`: names, URL, and languages. SearchAction is included only if the public search URL meets schema requirements.
- `WebPage` and applicable subtypes for editorial pages.
- `Product`: name, image, description, brand/organization, category, and only verified properties. Offers/prices/ratings are omitted unless real commerce data exists.
- `BreadcrumbList`: localized navigation hierarchy.
- `ContactPage` and `AboutPage` types where appropriate.

Admins do not paste arbitrary executable JSON-LD by default. A permission-restricted advanced override, if approved, is schema-validated and security-reviewed.

## 6. Sitemap and robots

- `/sitemap.xml` is a sitemap index by locale/content type when URL volume warrants it.
- Sitemaps contain only canonical, published, indexable URLs and reliable `lastmod` values from content updates.
- Image sitemap data is included only for public, rights-approved assets.
- Sitemap generation is dynamic/cached and invalidated on publish, unpublish, delete, or slug change.
- `robots.txt` references the sitemap and blocks crawling of admin, preview, and non-public technical paths while not treating robots as access control.
- Production and non-production robots policies are distinct; staging is authenticated and `noindex`.

## 7. On-page and content architecture

- One clear localized `h1` per page; headings reflect document hierarchy.
- Navigation, breadcrumbs, category links, related products, and contextual CTAs create useful internal links.
- Image alt text is content-specific and localized; decorative images use empty alt text.
- Optional product attributes disappear when missing instead of generating empty headings.
- Product/category copy remains original and verified; development seed content is not published.
- Arabic titles/descriptions are authored, not machine-translated automatically in production.

## 8. Redirects and errors

- Admin-managed redirects accept normalized internal paths, prevent loops/open redirects, and support 301/302 according to policy.
- Slug-change redirects are transactional with the content update.
- Unknown public URLs return a genuine HTTP 404 with a localized useful page, not a soft 404.
- Removed products return 410 only after an explicit content decision; otherwise they may redirect to a relevant category or remain 404.
- Server errors return correct 5xx status and are never cached as successful pages.

## 9. SEO dashboard indicators

The dashboard provides explainable checks, not a misleading ranking score:

- Missing/duplicate/overlong title.
- Missing/weak/overlong meta description.
- Missing canonical or hreflang counterpart.
- Missing social image or localized image metadata.
- Missing/empty `h1` source.
- Missing product description/category/image.
- Broken internal link or redirect chain.
- Non-indexable page included in sitemap.
- Structured-data validation failure.
- Unpublished/missing required translation.

Checks are grouped as blocking, warning, or informational. Length guidance is advisory because search engines render by pixel/context, not a guaranteed character count.

## 10. Performance and Core Web Vitals

- Hero/LCP media receives explicit dimensions, responsive `srcset/sizes`, a modern format, and priority only when truly above the fold.
- Below-fold media lazy-loads; content dimensions prevent layout shift.
- Fonts are self-hosted/subset by script and weight, preloaded sparingly, and use appropriate fallback metrics.
- Route-level code splitting keeps admin code out of public bundles.
- Server/CDN caches use controlled stale-while-revalidate; personalized admin responses are never publicly cached.
- Third-party maps, analytics, and chat widgets load only when configured and, where required, after consent/interaction.
- Performance budgets are defined in Stage 6 using real representative pages and deployment conditions.

## 11. Measurement

- Search Console/Bing equivalents and privacy-approved analytics may be configured after ownership and consent decisions.
- Track submitted inquiries/quotes as conversions only after successful server acceptance, with no message text or sensitive form data sent to analytics.
- Monitor indexed pages, crawl errors, sitemap processing, Core Web Vitals, top landing pages, and organic conversions.
- Analytics absence is shown honestly in the dashboard; sample traffic is never presented as real.

## 12. Release verification

For representative English and Arabic pages, automated and manual checks will verify:

- Correct HTTP status and server-rendered body copy.
- Unique title/description, canonical, hreflang, robots, and social metadata.
- Valid JSON-LD matching visible verified content.
- Sitemap inclusion/exclusion and redirect behavior.
- Heading order, alt text, internal links, and mobile rendering.
- No draft/private/admin content in output or caches.
