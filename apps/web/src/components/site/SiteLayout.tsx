import { ChevronDown, Languages, Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useParams } from 'react-router-dom';

import { Container } from '@/components/layout/Container';
import { PageTransition } from '@/components/motion/Motion';
import { Button } from '@/components/ui/button';
import { copy, isLocale, products } from '@/data/site-content';
import { cn } from '@/lib/cn';
import { useUiStore } from '@/stores/ui-store';

const paths = ['', 'about', 'products', 'import-export', 'quality', 'contact'];

export function SiteLayout() {
  const { locale: rawLocale } = useParams();
  const locale = isLocale(rawLocale) ? rawLocale : 'en';
  const c = copy[locale];
  const alternate = locale === 'en' ? 'ar' : 'en';
  const location = useLocation();
  const open = useUiStore((state) => state.isMobileNavigationOpen);
  const setOpen = useUiStore((state) => state.setMobileNavigationOpen);
  const [scrolled, setScrolled] = useState(false);
  const labels = Object.values(c.nav);
  const productsActive = location.pathname.includes(`/${locale}/products`);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = c.dir;
    setOpen(false);
  }, [c.dir, locale, location.pathname, setOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const alternatePath = location.pathname.replace(/^\/(en|ar)/, `/${alternate}`);

  return (
    <div dir={c.dir} className="min-h-screen bg-white text-[var(--color-text)]">
      <a
        href="#main-content"
        className="sr-only z-[100] bg-white p-3 focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        Skip to content
      </a>
      <header
        className={cn(
          'sticky top-0 z-50 border-b bg-white/95 backdrop-blur-xl transition-shadow duration-500',
          scrolled ? 'border-black/10 shadow-[0_12px_35px_rgba(16,61,42,0.10)]' : 'border-black/5',
        )}
      >
        <Container className="flex min-h-[5.25rem] items-center justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, x: c.dir === 'rtl' ? 18 : -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link to={`/${locale}`} aria-label="AL-AIBTIKAR home" className="shrink-0">
              <img
                src="/images/brand/al-aibtikar-logo-transparent.png"
                alt="AL-AIBTIKAR Import and Export"
                className="h-14 w-auto max-w-[190px] object-contain sm:max-w-[240px]"
              />
            </Link>
          </motion.div>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {paths
              .filter((path) => path !== 'products')
              .map((path) => {
                const index = paths.indexOf(path);
                return (
                  <NavLink
                    key={path}
                    end={!path}
                    to={`/${locale}${path ? `/${path}` : ''}`}
                    className={({ isActive }) =>
                      cn(
                        'rounded-lg px-3 py-2 text-sm font-semibold transition',
                        isActive
                          ? 'bg-[var(--color-surface-soft)] text-[var(--color-brand-green)]'
                          : 'text-slate-600 hover:text-[var(--color-brand-green-dark)]',
                      )
                    }
                  >
                    {labels[index]}
                  </NavLink>
                );
              })}
            <details className="group relative">
              <summary
                className={cn(
                  'flex cursor-pointer list-none items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition [&::-webkit-details-marker]:hidden',
                  productsActive
                    ? 'bg-[var(--color-surface-soft)] text-[var(--color-brand-green)]'
                    : 'text-slate-600 hover:text-[var(--color-brand-green-dark)]',
                )}
              >
                {c.nav.products}
                <ChevronDown className="size-4 transition group-open:rotate-180" />
              </summary>
              <div className="absolute start-0 top-full z-20 mt-3 w-64 rounded-2xl border border-[var(--color-border)] bg-white p-2 shadow-[0_20px_50px_rgba(16,61,42,0.16)]">
                <Link
                  to={`/${locale}/products`}
                  onClick={(event) => {
                    const menu = event.currentTarget.closest('details');
                    if (menu) menu.open = false;
                  }}
                  className="mb-1 block rounded-xl px-3 py-2 text-sm font-bold text-[var(--color-brand-green)] hover:bg-[var(--color-surface-soft)]"
                >
                  {locale === 'en' ? 'View all products' : 'عرض كل المنتجات'}
                </Link>
                {products.map((product) => (
                  <Link
                    key={product.slug}
                    to={`/${locale}/products/${product.slug}`}
                    onClick={(event) => {
                      const menu = event.currentTarget.closest('details');
                      if (menu) menu.open = false;
                    }}
                    className="block rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-brand-green-dark)]"
                  >
                    {product.name[locale]}
                  </Link>
                ))}
              </div>
            </details>
          </nav>
          <div className="hidden items-center gap-2 lg:flex">
            <Button asChild size="compact" variant="ghost">
              <Link to={alternatePath}>
                <Languages className="size-4" />
                {c.language}
              </Link>
            </Button>
            <Button asChild size="compact">
              <Link to={`/${locale}/request-quote`}>{c.quote}</Link>
            </Button>
          </div>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="grid size-11 place-items-center rounded-xl border border-[var(--color-border)] lg:hidden"
            aria-expanded={open}
            aria-label="Toggle navigation"
          >
            {open ? <X /> : <Menu />}
          </button>
        </Container>
        {open && (
          <div className="border-t bg-white lg:hidden">
            <Container className="grid gap-1 py-4">
              {paths
                .filter((path) => path !== 'products')
                .map((path) => {
                  const index = paths.indexOf(path);
                  return (
                    <NavLink
                      key={path}
                      end={!path}
                      to={`/${locale}${path ? `/${path}` : ''}`}
                      className="rounded-xl px-4 py-3 font-semibold text-slate-700 hover:bg-[var(--color-surface-soft)]"
                    >
                      {labels[index]}
                    </NavLink>
                  );
                })}
              <details className="rounded-xl border border-[var(--color-border)] px-4 py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between py-2 font-semibold text-slate-700 [&::-webkit-details-marker]:hidden">
                  <span>{c.nav.products}</span>
                  <ChevronDown className="size-4" />
                </summary>
                <div className="grid gap-1 pb-2 ps-3">
                  <Link
                    to={`/${locale}/products`}
                    onClick={(event) => {
                      const menu = event.currentTarget.closest('details');
                      if (menu) menu.open = false;
                    }}
                    className="rounded-lg px-3 py-2 text-sm font-bold text-[var(--color-brand-green)] hover:bg-[var(--color-surface-soft)]"
                  >
                    {locale === 'en' ? 'View all products' : 'عرض كل المنتجات'}
                  </Link>
                  {products.map((product) => (
                    <Link
                      key={product.slug}
                      to={`/${locale}/products/${product.slug}`}
                      onClick={(event) => {
                        const menu = event.currentTarget.closest('details');
                        if (menu) menu.open = false;
                      }}
                      className="rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-[var(--color-surface-soft)]"
                    >
                      {product.name[locale]}
                    </Link>
                  ))}
                </div>
              </details>
              <div className="mt-2 flex gap-2">
                <Button asChild variant="outline" className="flex-1">
                  <Link to={alternatePath}>{c.language}</Link>
                </Button>
                <Button asChild className="flex-1">
                  <Link to={`/${locale}/request-quote`}>{c.quote}</Link>
                </Button>
              </div>
            </Container>
          </div>
        )}
      </header>
      <main id="main-content">
        <PageTransition key={location.pathname}>
          <Outlet />
        </PageTransition>
      </main>
      <a
        href="https://wa.me/201211374898?text=Hello%20AL-AIBTIKAR%2C%20I%20would%20like%20to%20ask%20about%20your%20products."
        target="_blank"
        rel="noreferrer"
        aria-label={
          locale === 'en' ? 'Chat with AL-AIBTIKAR on WhatsApp' : 'تواصل مع الابتكار عبر واتساب'
        }
        title={
          locale === 'en'
            ? 'Chat on WhatsApp: +20 121 137 4898'
            : 'تواصل عبر واتساب: +20 121 137 4898'
        }
        className="fixed bottom-5 end-5 z-[60] grid size-14 place-items-center rounded-full bg-[#16a34a] text-white shadow-[0_14px_35px_rgba(22,163,74,0.35)] transition hover:-translate-y-1 hover:bg-[#12833d] focus-visible:outline-white sm:bottom-7 sm:end-7"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-7 fill-current"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.39 1.27 4.82L2 22l5.42-1.36a9.86 9.86 0 0 0 4.62 1.18h.01c5.46 0 9.9-4.45 9.9-9.91C21.95 6.45 17.5 2 12.04 2Zm5.76 14.03c-.24.67-1.4 1.3-1.93 1.35-.5.05-1.14.07-1.84-.12-.42-.11-.96-.31-1.65-.61-2.9-1.25-4.8-4.17-4.95-4.36-.14-.19-1.18-1.57-1.18-3 0-1.42.74-2.12 1-2.4.26-.28.57-.35.76-.35.19 0 .38 0 .55.01.18.01.42-.07.66.5.24.58.82 2 .9 2.15.07.14.12.31.02.5-.1.19-.14.31-.28.48-.14.17-.3.38-.43.51-.14.14-.29.29-.12.57.17.28.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.35 1.44.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.64-.14.26.09 1.65.78 1.93.92.28.14.47.21.54.33.07.12.07.69-.17 1.36Z" />
        </svg>
      </a>
      <footer className="bg-[var(--color-brand-green-dark)] text-white">
        <Container className="grid gap-10 py-14 md:grid-cols-[1.3fr_0.7fr_0.7fr]">
          <div>
            <img
              src="/images/brand/al-aibtikar-logo-transparent.png"
              alt="AL-AIBTIKAR"
              className="h-16 rounded-lg bg-white object-contain p-1"
            />
            <p className="mt-5 max-w-md leading-7 text-white/70">
              {locale === 'en'
                ? 'Agricultural import and export service built around clear requirements and dependable coordination.'
                : 'خدمة لاستيراد وتصدير المنتجات الزراعية تقوم على وضوح المتطلبات والتنسيق الموثوق.'}
            </p>
          </div>
          <div>
            <h2 className="font-bold">{locale === 'en' ? 'Company' : 'الشركة'}</h2>
            <div className="mt-4 grid gap-3 text-sm text-white/70">
              <Link to={`/${locale}/about`}>{c.nav.about}</Link>
              <Link to={`/${locale}/quality`}>{c.nav.quality}</Link>
              <Link to={`/${locale}/contact`}>{c.nav.contact}</Link>
            </div>
          </div>
          <div>
            <h2 className="font-bold">{locale === 'en' ? 'Trade' : 'التجارة'}</h2>
            <div className="mt-4 grid gap-3 text-sm text-white/70">
              <Link to={`/${locale}/products`}>{c.nav.products}</Link>
              <Link to={`/${locale}/import-export`}>{c.nav.trade}</Link>
              <Link to={`/${locale}/request-quote`}>{c.quote}</Link>
            </div>
          </div>
        </Container>
        <div className="border-t border-white/10">
          <Container className="flex flex-col gap-3 py-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} AL-AIBTIKAR Import &amp; Export</span>
            <div className="flex gap-4">
              <Link to={`/${locale}/privacy`}>{locale === 'en' ? 'Privacy' : 'الخصوصية'}</Link>
              <Link to="/admin/login">{locale === 'en' ? 'Admin' : 'الإدارة'}</Link>
            </div>
          </Container>
        </div>
      </footer>
    </div>
  );
}
