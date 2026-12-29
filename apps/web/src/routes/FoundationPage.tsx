import { localeSchema, type Locale } from '@al-aibtikar/contracts';
import { ArrowRight, CheckCircle2, Languages, Leaf, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';

import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/button';
import { NotFoundPage } from '@/routes/NotFoundPage';

const copy: Record<
  Locale,
  {
    direction: 'ltr' | 'rtl';
    eyebrow: string;
    title: string;
    body: string;
    stage: string;
    switchLabel: string;
  }
> = {
  en: {
    direction: 'ltr',
    eyebrow: 'AL-AIBTIKAR Import & Export',
    title: 'A secure, bilingual foundation for the complete platform.',
    body: 'The rendering, design-system, API, validation, and database foundations are being established before business modules are implemented.',
    stage: 'Stage 2 — Project foundation',
    switchLabel: 'العربية',
  },
  ar: {
    direction: 'rtl',
    eyebrow: 'شركة الابتكار للاستيراد والتصدير',
    title: 'أساس آمن وثنائي اللغة للمنصة الكاملة.',
    body: 'يتم تجهيز أسس العرض ونظام التصميم وواجهة البرمجة والتحقق وقاعدة البيانات قبل تنفيذ وحدات الأعمال.',
    stage: 'المرحلة الثانية — تأسيس المشروع',
    switchLabel: 'English',
  },
};

const readinessItems = [
  { icon: Leaf, label: 'Brand-ready design tokens' },
  { icon: ShieldCheck, label: 'Centralized validation and errors' },
  { icon: CheckCircle2, label: 'Server-rendered React foundation' },
];

export function FoundationPage() {
  const { locale: localeParameter } = useParams();
  const parsedLocale = localeSchema.safeParse(localeParameter);
  const reduceMotion = useReducedMotion();

  if (!parsedLocale.success) {
    return <NotFoundPage />;
  }

  const locale = parsedLocale.data;
  const content = copy[locale];
  const alternateLocale = locale === 'en' ? 'ar' : 'en';

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = content.direction;
  }, [content.direction, locale]);

  return (
    <div
      dir={content.direction}
      className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-text)]"
    >
      <Helmet>
        <title>{content.eyebrow} | Foundation</title>
        <meta
          name="description"
          content="Stage 2 technical foundation for the AL-AIBTIKAR corporate website and CMS."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <header className="border-b border-[var(--color-border)] bg-white/95">
        <Container className="flex min-h-20 items-center justify-between gap-4">
          <Link to={`/${locale}`} className="flex items-center gap-3" aria-label={content.eyebrow}>
            <span className="grid size-11 place-items-center rounded-xl bg-[var(--color-brand-green-dark)] text-white">
              <Leaf aria-hidden="true" className="size-5" />
            </span>
            <span>
              <span className="block text-sm font-bold tracking-[0.08em] text-[var(--color-brand-green-dark)]">
                AL-AIBTIKAR
              </span>
              <span className="block text-xs text-[var(--color-text-muted)]">
                Import &amp; Export
              </span>
            </span>
          </Link>

          <Button asChild variant="ghost" size="compact">
            <Link to={`/${alternateLocale}`} lang={alternateLocale}>
              <Languages aria-hidden="true" className="size-4" />
              {content.switchLabel}
            </Link>
          </Button>
        </Container>
      </header>

      <main>
        <Container className="grid min-h-[calc(100vh-5rem)] items-center gap-12 py-16 lg:grid-cols-[1.2fr_0.8fr] lg:py-24">
          <motion.section
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <p className="text-sm font-bold uppercase tracking-[0.17em] text-[var(--color-brand-orange)]">
              {content.stage}
            </p>
            <h1 className="mt-5 max-w-4xl text-balance text-4xl font-bold leading-tight text-[var(--color-brand-green-dark)] sm:text-5xl lg:text-6xl">
              {content.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--color-text-muted)]">
              {content.body}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--color-brand-green)] px-5 text-sm font-semibold text-white">
                Foundation ready for verification
                <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
              </span>
            </div>
          </motion.section>

          <motion.aside
            aria-label="Foundation capabilities"
            className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface-soft)] p-6 shadow-[0_22px_65px_rgba(16,61,42,0.08)] sm:p-8"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: reduceMotion ? 0 : 0.12, duration: 0.45 }}
          >
            <div className="rounded-2xl bg-[var(--color-brand-green-dark)] p-6 text-white">
              <p className="text-sm font-semibold text-white/70">Architecture baseline</p>
              <p className="mt-2 text-2xl font-bold">SSR Web + REST API + PostgreSQL</p>
            </div>
            <ul className="mt-4 space-y-3">
              {readinessItems.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] bg-white p-4 text-sm font-semibold text-[var(--color-brand-green-dark)]"
                >
                  <Icon aria-hidden="true" className="size-5 text-[var(--color-brand-green)]" />
                  {label}
                </li>
              ))}
            </ul>
          </motion.aside>
        </Container>
      </main>
    </div>
  );
}
