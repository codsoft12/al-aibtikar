import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  ChevronRight,
  ClipboardCheck,
  Globe2,
  Search,
  Send,
  Ship,
  Sprout,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import { Link, Navigate, useParams } from 'react-router-dom';
import { z } from 'zod';

import { Container } from '@/components/layout/Container';
import {
  ImageReveal,
  Reveal,
  StaggerContainer,
  StaggerItem,
  TextReveal,
} from '@/components/motion/Motion';
import { Button } from '@/components/ui/button';
import { Input, Label, Select, Textarea } from '@/components/ui/form-controls';
import { copy, isLocale, products, type Locale, type Product } from '@/data/site-content';
import { cn } from '@/lib/cn';

function useLocale() {
  const { locale: value } = useParams();
  return isLocale(value) ? value : null;
}

function Meta({
  locale,
  title,
  description,
}: {
  locale: Locale;
  title: string;
  description: string;
}) {
  return (
    <Helmet>
      <title>{title} | AL-AIBTIKAR</title>
      <meta name="description" content={description} />
      <meta name="robots" content="noindex, nofollow" />
      <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} />
    </Helmet>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-[var(--color-brand-orange)]">
      {children}
    </p>
  );
}

function PageIntro({
  locale,
  eyebrow,
  title,
  body,
}: {
  locale: Locale;
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[var(--color-surface-soft)] py-16 sm:py-24">
      <div className="absolute -end-20 -top-36 size-96 rounded-full border-[70px] border-[color-mix(in_srgb,var(--color-brand-green)_8%,transparent)]" />
      <Container className="relative">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-4xl text-balance text-4xl font-extrabold leading-[1.08] text-[var(--color-brand-green-dark)] sm:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">{body}</p>
        <div className="mt-7 text-sm text-slate-500">
          <Link to={`/${locale}`} className="font-semibold text-[var(--color-brand-green)]">
            {copy[locale].nav.home}
          </Link>
          <ChevronRight className="mx-2 inline size-4 rtl:rotate-180" />
          {title}
        </div>
      </Container>
    </section>
  );
}

function ProductVisual({ product, className }: { product: Product; className?: string }) {
  return (
    <div className={cn('overflow-hidden bg-[#f4ead8]', className)}>
      <img
        src="/images/seed/product-collection.png"
        alt={product.name.en}
        className="size-full scale-[2.35] object-cover transition duration-700 group-hover:scale-[2.5]"
        style={{ objectPosition: product.imagePosition }}
      />
    </div>
  );
}

function ProductCard({
  product,
  locale,
  onQuickView,
}: {
  product: Product;
  locale: Locale;
  onQuickView?: (product: Product) => void;
}) {
  return (
    <motion.article
      whileHover={{ y: -7, scale: 1.01 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group overflow-hidden rounded-3xl border border-[var(--color-border)] bg-white shadow-[0_18px_50px_rgba(16,61,42,0.06)] transition-shadow hover:shadow-[0_24px_70px_rgba(16,61,42,0.15)]"
    >
      <ProductVisual product={product} className="aspect-[4/3]" />
      <div className="p-5 text-center sm:p-6">
        <span className="inline-flex rounded-full bg-[var(--color-surface-soft)] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.15em] text-[var(--color-brand-green)]">
          {product.category === 'fruits'
            ? locale === 'en'
              ? 'Fruit'
              : 'فواكه'
            : locale === 'en'
              ? 'Vegetable'
              : 'خضروات'}
        </span>
        <h3 className="mt-3 text-2xl font-bold text-[var(--color-brand-green-dark)]">
          {product.name[locale]}
        </h3>
        <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600">{product.summary[locale]}</p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Link
            to={`/${locale}/products/${product.slug}`}
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[var(--color-brand-green)] px-5 text-sm font-bold text-white transition hover:bg-[var(--color-brand-green-dark)]"
          >
            {locale === 'en' ? 'Details' : 'التفاصيل'}
            <ArrowRight className="size-4 rtl:rotate-180" />
          </Link>
          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="inline-flex min-h-10 items-center rounded-full border border-[var(--color-border)] px-4 text-sm font-bold text-[var(--color-brand-green-dark)] transition hover:border-[var(--color-brand-green)] hover:bg-[var(--color-surface-soft)]"
            >
              {locale === 'en' ? 'Quick view' : 'معاينة سريعة'}
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function HomePage() {
  const locale = useLocale();
  if (!locale) return <Navigate to="/en" replace />;
  const c = copy[locale];
  const steps =
    locale === 'en'
      ? [
          [
            '01',
            'Define the requirement',
            'Tell us the product, volume, destination and timeline.',
          ],
          [
            '02',
            'Confirm the trade plan',
            'Availability, packing and logistics details are aligned before commitment.',
          ],
          [
            '03',
            'Coordinate delivery',
            'The order moves through agreed handling and shipping checkpoints.',
          ],
        ]
      : [
          ['٠١', 'تحديد المتطلبات', 'أخبرنا بالمنتج والكمية والوجهة والجدول الزمني.'],
          [
            '٠٢',
            'تأكيد خطة التجارة',
            'يتم الاتفاق على التوفر والتعبئة والخدمات اللوجستية قبل الالتزام.',
          ],
          ['٠٣', 'تنسيق التسليم', 'يمر الطلب بنقاط المتابعة المتفق عليها للتجهيز والشحن.'],
        ];
  return (
    <>
      <Meta
        locale={locale}
        title={locale === 'en' ? 'Agricultural Import & Export' : 'الاستيراد والتصدير الزراعي'}
        description={c.heroBody}
      />
      <section className="relative min-h-[730px] overflow-hidden bg-[var(--color-brand-green-dark)] text-white lg:min-h-[760px]">
        <motion.img
          src="/images/seed/hero-produce-export.png"
          alt="Fresh produce prepared for export"
          className="absolute inset-0 size-full object-cover object-center"
          initial={{ scale: 1.08, opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
          animate={{ scale: 1, opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b2e20]/95 via-[#0b2e20]/75 to-transparent rtl:bg-gradient-to-l" />
        <Container className="relative flex min-h-[730px] items-center py-20 lg:min-h-[760px]">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <Eyebrow>{c.heroEyebrow}</Eyebrow>
            <h1 className="mt-5 text-balance text-5xl font-black leading-[1.02] sm:text-6xl lg:text-7xl">
              <TextReveal>{c.heroTitle}</TextReveal>
            </h1>
            <Reveal delay={0.28}>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-white/80 sm:text-xl">
                {c.heroBody}
              </p>
            </Reveal>
            <Reveal delay={0.4}>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button asChild className="bg-[var(--color-brand-orange)] hover:bg-[#a83f07]">
                  <Link to={`/${locale}/products`}>
                    {c.explore}
                    <ArrowRight className="size-4 rtl:rotate-180" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-white/30 bg-white/10 text-white hover:bg-white/20"
                >
                  <Link to={`/${locale}/import-export`}>{c.process}</Link>
                </Button>
              </div>
            </Reveal>
          </motion.div>
        </Container>
      </section>
      <section className="py-20 sm:py-28">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow>{locale === 'en' ? 'Seed catalog' : 'كتالوج تجريبي'}</Eyebrow>
              <h2 className="mt-3 max-w-2xl text-4xl font-extrabold text-[var(--color-brand-green-dark)] sm:text-5xl">
                {locale === 'en'
                  ? 'A focused range for fresh produce trade.'
                  : 'تشكيلة مركزة لتجارة المنتجات الطازجة.'}
              </h2>
            </div>
            <Button asChild variant="outline">
              <Link to={`/${locale}/products`}>
                {locale === 'en' ? 'View full catalog' : 'عرض الكتالوج الكامل'}
              </Link>
            </Button>
          </div>
          <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {products
              .filter((p) => p.featured)
              .map((product) => (
                <StaggerItem key={product.slug}>
                  <ProductCard product={product} locale={locale} />
                </StaggerItem>
              ))}
          </StaggerContainer>
        </Container>
      </section>
      <section className="bg-[var(--color-surface-soft)] py-20 sm:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <ImageReveal className="overflow-hidden rounded-[2rem] shadow-2xl">
            <img
              src="/images/seed/quality-control.png"
              alt="Produce quality inspection"
              className="aspect-[4/3] size-full object-cover"
            />
          </ImageReveal>
          <Reveal direction="right">
            <Eyebrow>{locale === 'en' ? 'A clear operating approach' : 'منهج عمل واضح'}</Eyebrow>
            <h2 className="mt-3 text-4xl font-extrabold text-[var(--color-brand-green-dark)] sm:text-5xl">
              {locale === 'en'
                ? 'Quality starts with aligned expectations.'
                : 'تبدأ الجودة من وضوح التوقعات.'}
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              {locale === 'en'
                ? 'Product specifications, packing, availability and documentation should be confirmed for every order. Our frontend is ready to capture those details before the operations system is connected.'
                : 'يجب تأكيد مواصفات المنتج والتعبئة والتوفر والمستندات لكل طلب. الواجهة جاهزة لجمع هذه التفاصيل قبل ربط نظام العمليات.'}
            </p>
            <ul className="mt-8 grid gap-4">
              {(locale === 'en'
                ? [
                    'Requirement-led sourcing',
                    'Handling and packing coordination',
                    'Document and delivery checkpoints',
                  ]
                : [
                    'توريد مبني على المتطلبات',
                    'تنسيق التعامل والتعبئة',
                    'نقاط متابعة للمستندات والتسليم',
                  ]
              ).map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 font-semibold text-[var(--color-brand-green-dark)]"
                >
                  <span className="grid size-7 place-items-center rounded-full bg-[var(--color-brand-green)] text-white">
                    <Check className="size-4" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>
      <section className="py-20 sm:py-28">
        <Container>
          <div className="text-center">
            <Eyebrow>
              {locale === 'en' ? 'From enquiry to delivery' : 'من الاستفسار إلى التسليم'}
            </Eyebrow>
            <h2 className="mx-auto mt-3 max-w-3xl text-4xl font-extrabold text-[var(--color-brand-green-dark)]">
              {locale === 'en'
                ? 'A practical path for every trade request.'
                : 'مسار عملي لكل طلب تجاري.'}
            </h2>
          </div>
          <StaggerContainer className="mt-12 grid gap-6 lg:grid-cols-3">
            {steps.map(([number, title, body]) => (
              <StaggerItem
                key={number}
                className="rounded-3xl border border-[var(--color-border)] p-7"
              >
                <span className="text-5xl font-black text-[color-mix(in_srgb,var(--color-brand-orange)_22%,white)]">
                  {number}
                </span>
                <h3 className="mt-5 text-xl font-bold text-[var(--color-brand-green-dark)]">
                  {title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">{body}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>
      <Cta locale={locale} />
    </>
  );
}

export function ProductsPage() {
  const locale = useLocale();
  if (!locale) return <Navigate to="/en" replace />;
  const [category, setCategory] = useState<'all' | Product['category']>('all');
  const [search, setSearch] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  useEffect(() => {
    if (!selectedProduct) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProduct(null);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [selectedProduct]);
  const filtered = useMemo(
    () =>
      products.filter(
        (product) =>
          (category === 'all' || product.category === category) &&
          product.name[locale].toLowerCase().includes(search.toLowerCase()),
      ),
    [category, locale, search],
  );
  return (
    <>
      <Meta
        locale={locale}
        title={locale === 'en' ? 'Products' : 'المنتجات'}
        description="Seed agricultural product catalog."
      />
      <PageIntro
        locale={locale}
        eyebrow={locale === 'en' ? 'Product catalog' : 'كتالوج المنتجات'}
        title={
          locale === 'en'
            ? 'Fresh produce for commercial enquiries.'
            : 'منتجات طازجة للاستفسارات التجارية.'
        }
        body={
          locale === 'en'
            ? 'Browse the seed catalog now. Origin, grade, season, packing and minimum quantities will be confirmed for each live enquiry.'
            : 'تصفح الكتالوج التجريبي الآن. سيتم تأكيد المنشأ والدرجة والموسم والتعبئة والحد الأدنى للكميات لكل استفسار فعلي.'
        }
      />
      <Container className="py-16 sm:py-24">
        <div className="flex flex-col gap-4 rounded-2xl bg-[var(--color-surface-soft)] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search className="absolute start-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={locale === 'en' ? 'Search products' : 'ابحث عن منتج'}
              className="ps-11"
            />
          </div>
          <div className="flex gap-2">
            {(['all', 'fruits', 'vegetables'] as const).map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={cn(
                  'rounded-xl px-4 py-3 text-sm font-bold capitalize',
                  category === item
                    ? 'bg-[var(--color-brand-green)] text-white'
                    : 'bg-white text-slate-600',
                )}
              >
                {locale === 'en'
                  ? item
                  : item === 'all'
                    ? 'الكل'
                    : item === 'fruits'
                      ? 'فواكه'
                      : 'خضروات'}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-7 text-sm text-slate-500">
          {filtered.length} {locale === 'en' ? 'seed products' : 'منتجات تجريبية'}
        </p>
        <StaggerContainer className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {filtered.map((product) => (
            <StaggerItem key={product.slug}>
              <ProductCard product={product} locale={locale} onQuickView={setSelectedProduct} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
      {selectedProduct && (
        <div
          className="fixed inset-0 z-[80] grid place-items-center bg-[rgba(13,31,22,0.72)] p-4 backdrop-blur-sm sm:p-8"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedProduct(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-view-title"
            className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[2rem] bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label={locale === 'en' ? 'Close product details' : 'إغلاق تفاصيل المنتج'}
              className="absolute end-4 top-4 z-10 grid size-11 place-items-center rounded-full bg-white/90 text-[var(--color-brand-green-dark)] shadow-lg transition hover:bg-white"
            >
              <X className="size-5" />
            </button>
            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              <ProductVisual product={selectedProduct} className="min-h-[320px] lg:min-h-[560px]" />
              <div className="p-7 sm:p-10">
                <span className="inline-flex rounded-full bg-[var(--color-surface-soft)] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--color-brand-green)]">
                  {selectedProduct.category === 'fruits'
                    ? locale === 'en'
                      ? 'Fresh fruit'
                      : 'فواكه طازجة'
                    : locale === 'en'
                      ? 'Fresh vegetable'
                      : 'خضروات طازجة'}
                </span>
                <h2
                  id="quick-view-title"
                  className="mt-4 text-4xl font-black text-[var(--color-brand-green-dark)] sm:text-5xl"
                >
                  {selectedProduct.name[locale]}
                </h2>
                <p className="mt-5 text-lg leading-8 text-slate-600">
                  {selectedProduct.summary[locale]}
                </p>
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {(locale === 'en'
                    ? [
                        ['Trade status', 'Available for enquiry'],
                        ['Packing', 'Confirmed per order'],
                        ['Specification', 'Confirmed per enquiry'],
                        ['Next step', 'Share your requirement'],
                      ]
                    : [
                        ['حالة التجارة', 'متاح للاستفسار'],
                        ['التعبئة', 'تُحدد لكل طلب'],
                        ['المواصفات', 'تُحدد لكل استفسار'],
                        ['الخطوة التالية', 'شارك متطلباتك'],
                      ]
                  ).map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-2xl border border-[var(--color-border)] p-4"
                    >
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        {label}
                      </p>
                      <p className="mt-2 font-bold text-[var(--color-brand-green-dark)]">{value}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-sm leading-6 text-slate-500">
                  {locale === 'en'
                    ? 'Seed catalog details are editable preview content. Origin, grade, season, quantity and delivery terms are confirmed by the trade team for each live enquiry.'
                    : 'تفاصيل الكتالوج تجريبية وقابلة للتعديل. يتم تأكيد المنشأ والدرجة والموسم والكمية وشروط التسليم لكل استفسار فعلي.'}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild>
                    <Link to={`/${locale}/request-quote?product=${selectedProduct.slug}`}>
                      {copy[locale].quote}
                      <ArrowRight className="size-4 rtl:rotate-180" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to={`/${locale}/products/${selectedProduct.slug}`}>
                      {locale === 'en' ? 'Full details' : 'التفاصيل الكاملة'}
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
      <Cta locale={locale} />
    </>
  );
}

export function ProductDetailPage() {
  const locale = useLocale();
  const { slug } = useParams();
  if (!locale) return <Navigate to="/en" replace />;
  const product = products.find((item) => item.slug === slug);
  if (!product) return <Navigate to={`/${locale}/products`} replace />;
  return (
    <>
      <Meta locale={locale} title={product.name[locale]} description={product.summary[locale]} />
      <Container className="grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2">
        <ProductVisual product={product} className="aspect-square rounded-[2rem]" />
        <Reveal direction="right">
          <Eyebrow>
            {product.category === 'fruits'
              ? locale === 'en'
                ? 'Fresh fruit'
                : 'فواكه طازجة'
              : locale === 'en'
                ? 'Fresh vegetable'
                : 'خضروات طازجة'}
          </Eyebrow>
          <h1 className="mt-4 text-5xl font-black text-[var(--color-brand-green-dark)]">
            {product.name[locale]}
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">{product.summary[locale]}</p>
          <div className="mt-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-soft)] p-6">
            <h2 className="font-bold text-[var(--color-brand-green-dark)]">
              {locale === 'en'
                ? 'Specifications confirmed per order'
                : 'يتم تأكيد المواصفات لكل طلب'}
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {locale === 'en'
                ? 'Origin, variety, grade, size, season, packing, storage, quantity and delivery terms are intentionally not assumed. Include them in your quote request for confirmation.'
                : 'لا نفترض المنشأ أو الصنف أو الدرجة أو الحجم أو الموسم أو التعبئة أو التخزين أو الكمية أو شروط التسليم. أضفها إلى طلب عرض السعر للتأكيد.'}
            </p>
          </div>
          <Button asChild className="mt-8">
            <Link to={`/${locale}/request-quote?product=${product.slug}`}>
              {copy[locale].quote}
              <ArrowRight className="size-4 rtl:rotate-180" />
            </Link>
          </Button>
        </Reveal>
      </Container>
    </>
  );
}

const infoPages = {
  about: {
    icon: Sprout,
    en: [
      'About AL-AIBTIKAR',
      'A trade partner shaped around clarity.',
      'AL-AIBTIKAR is presented as an agricultural import and export business serving commercial enquiries. Detailed history, legal registration and verified company facts will be published when supplied.',
      ['Clear communication', 'Requirement-led coordination', 'Bilingual service'],
    ],
    ar: [
      'عن الابتكار',
      'شريك تجاري يقوم على الوضوح.',
      'تُقدَّم الابتكار كشركة تعمل في استيراد وتصدير المنتجات الزراعية لخدمة الاستفسارات التجارية. سيتم نشر التاريخ التفصيلي والتسجيل القانوني وبيانات الشركة الموثقة عند توفيرها.',
      ['تواصل واضح', 'تنسيق مبني على المتطلبات', 'خدمة ثنائية اللغة'],
    ],
  },
  'import-export': {
    icon: Ship,
    en: [
      'Import & export',
      'Trade coordination from requirement to destination.',
      'The service journey is designed to align product requirements, commercial terms, documentation and logistics before delivery.',
      ['Sourcing enquiries', 'Packing coordination', 'Shipping checkpoints'],
    ],
    ar: [
      'الاستيراد والتصدير',
      'تنسيق التجارة من المتطلبات إلى الوجهة.',
      'تم تصميم رحلة الخدمة لمواءمة متطلبات المنتج والشروط التجارية والمستندات والخدمات اللوجستية قبل التسليم.',
      ['استفسارات التوريد', 'تنسيق التعبئة', 'متابعة الشحن'],
    ],
  },
  quality: {
    icon: ClipboardCheck,
    en: [
      'Quality approach',
      'Defined checks, not unsupported claims.',
      'Quality information will be tied to each product and order. No certification is claimed until its evidence is supplied and verified.',
      [
        'Product specification review',
        'Handling and packing checks',
        'Order-specific documentation',
      ],
    ],
    ar: [
      'منهج الجودة',
      'فحوصات محددة دون ادعاءات غير موثقة.',
      'سيتم ربط معلومات الجودة بكل منتج وطلب. لا يتم ادعاء أي شهادة حتى يتم توفير دليلها والتحقق منها.',
      ['مراجعة مواصفات المنتج', 'فحوصات التعامل والتعبئة', 'مستندات خاصة بكل طلب'],
    ],
  },
} as const;

export function InfoPage({ page }: { page: keyof typeof infoPages }) {
  const locale = useLocale();
  if (!locale) return <Navigate to="/en" replace />;
  const data = infoPages[page];
  const [eyebrow, title, body, points] = data[locale];
  const Icon = data.icon;
  return (
    <>
      <Meta locale={locale} title={eyebrow} description={body} />
      <PageIntro locale={locale} eyebrow={eyebrow} title={title} body={body} />
      <section className="py-16 sm:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <ImageReveal className="relative">
            <img
              src={
                page === 'quality'
                  ? '/images/seed/quality-control.png'
                  : page === 'import-export'
                    ? '/images/seed/hero-produce-export.png'
                    : '/images/seed/product-collection.png'
              }
              alt=""
              className="aspect-[4/3] w-full rounded-[2rem] object-cover"
            />
            <span className="absolute -bottom-5 -end-5 grid size-24 place-items-center rounded-3xl bg-[var(--color-brand-orange)] text-white shadow-xl">
              <Icon className="size-10" />
            </span>
          </ImageReveal>
          <Reveal direction="right">
            <Eyebrow>{locale === 'en' ? 'What to expect' : 'ما الذي تتوقعه'}</Eyebrow>
            <h2 className="mt-3 text-4xl font-extrabold text-[var(--color-brand-green-dark)]">
              {locale === 'en'
                ? 'Built for accountable trade conversations.'
                : 'مصمم لمحادثات تجارية مسؤولة.'}
            </h2>
            <div className="mt-8 grid gap-4">
              {points.map((point, index) => (
                <div
                  key={point}
                  className="flex gap-4 rounded-2xl border border-[var(--color-border)] p-5"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--color-surface-soft)] font-black text-[var(--color-brand-orange)]">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-[var(--color-brand-green-dark)]">{point}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {locale === 'en'
                        ? 'Details are confirmed against the needs of each live enquiry.'
                        : 'يتم تأكيد التفاصيل وفق احتياجات كل استفسار فعلي.'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>
      <Cta locale={locale} />
    </>
  );
}

const enquirySchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  phone: z.string().optional(),
  product: z.string().optional(),
  message: z.string().min(10),
});
type Enquiry = z.infer<typeof enquirySchema>;

export function FormPage({ kind }: { kind: 'contact' | 'quote' }) {
  const locale = useLocale();
  if (!locale) return <Navigate to="/en" replace />;
  const [validated, setValidated] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Enquiry>({ resolver: zodResolver(enquirySchema) });
  const isQuote = kind === 'quote';
  const title = isQuote ? copy[locale].quote : copy[locale].nav.contact;
  return (
    <>
      <Meta locale={locale} title={title} description={title} />
      <PageIntro
        locale={locale}
        eyebrow={
          isQuote
            ? locale === 'en'
              ? 'Commercial enquiry'
              : 'استفسار تجاري'
            : locale === 'en'
              ? 'Start a conversation'
              : 'ابدأ المحادثة'
        }
        title={
          isQuote
            ? locale === 'en'
              ? 'Tell us what your order needs.'
              : 'أخبرنا بما يحتاجه طلبك.'
            : locale === 'en'
              ? 'How can we help?'
              : 'كيف يمكننا مساعدتك؟'
        }
        body={
          locale === 'en'
            ? 'Complete the form below. During this frontend phase, your entries are validated locally but are not sent or stored.'
            : 'أكمل النموذج أدناه. خلال مرحلة الواجهة الحالية، يتم التحقق من المدخلات محلياً دون إرسالها أو حفظها.'
        }
      />
      <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[0.7fr_1.3fr]">
        <Reveal direction="left">
          <aside className="rounded-3xl bg-[var(--color-brand-green-dark)] p-8 text-white">
            <Globe2 className="size-9 text-[var(--color-brand-orange)]" />
            <h2 className="mt-7 text-2xl font-bold">
              {locale === 'en' ? 'Frontend preview mode' : 'وضع معاينة الواجهة'}
            </h2>
            <p className="mt-4 leading-7 text-white/70">
              {locale === 'en'
                ? 'Company phone, email and address will appear here after you provide and verify them. The server connection is the next phase.'
                : 'سيظهر هنا هاتف الشركة وبريدها وعنوانها بعد توفيرها والتحقق منها. ربط الخادم هو المرحلة التالية.'}
            </p>
          </aside>
        </Reveal>
        <Reveal direction="right">
          <form
            onSubmit={handleSubmit(() => setValidated(true))}
            className="grid gap-5 rounded-3xl border border-[var(--color-border)] p-6 sm:p-9"
            noValidate
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label={locale === 'en' ? 'Name' : 'الاسم'} error={errors.name}>
                <Input {...register('name')} />
              </Field>
              <Field
                label={locale === 'en' ? 'Business email' : 'البريد التجاري'}
                error={errors.email}
              >
                <Input type="email" {...register('email')} />
              </Field>
              <Field label={locale === 'en' ? 'Company' : 'الشركة'}>
                <Input {...register('company')} />
              </Field>
              <Field label={locale === 'en' ? 'Phone' : 'الهاتف'}>
                <Input {...register('phone')} />
              </Field>
            </div>
            {isQuote && (
              <Field label={locale === 'en' ? 'Product of interest' : 'المنتج المطلوب'}>
                <Select {...register('product')}>
                  <option value="">
                    {locale === 'en' ? 'Select a seed product' : 'اختر منتجاً تجريبياً'}
                  </option>
                  {products.map((product) => (
                    <option key={product.slug} value={product.slug}>
                      {product.name[locale]}
                    </option>
                  ))}
                </Select>
              </Field>
            )}
            <Field label={locale === 'en' ? 'Requirements' : 'المتطلبات'} error={errors.message}>
              <Textarea
                {...register('message')}
                placeholder={
                  locale === 'en'
                    ? 'Product, quantity, destination, packing and expected timeline…'
                    : 'المنتج والكمية والوجهة والتعبئة والجدول الزمني المتوقع…'
                }
              />
            </Field>
            <AnimatePresence initial={false}>
              {validated && (
                <motion.div
                  role="status"
                  initial={{ opacity: 0, y: 8, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, y: -8, height: 0 }}
                  className="rounded-xl bg-green-50 p-4 text-sm font-semibold text-green-800"
                >
                  {locale === 'en'
                    ? 'Form validated locally. Nothing has been sent or stored yet.'
                    : 'تم التحقق من النموذج محلياً. لم يتم إرسال أو حفظ أي بيانات بعد.'}
                </motion.div>
              )}
            </AnimatePresence>
            <Button type="submit">
              <Send className="size-4" />
              {locale === 'en' ? 'Validate enquiry' : 'التحقق من الاستفسار'}
            </Button>
          </form>
        </Reveal>
      </Container>
    </>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: { message?: string } | undefined;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label>{label}</Label>
      {children}
      {error && <p className="mt-1 text-xs text-red-600">Please enter a valid value.</p>}
    </div>
  );
}

function Cta({ locale }: { locale: Locale }) {
  return (
    <section className="bg-[var(--color-brand-green)] py-16 text-white">
      <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl font-extrabold">
            {locale === 'en' ? 'Have a product requirement?' : 'لديك متطلبات لمنتج؟'}
          </h2>
          <p className="mt-2 text-white/75">
            {locale === 'en'
              ? 'Share the details and prepare the enquiry for server submission.'
              : 'شارك التفاصيل وجهّز الاستفسار للإرسال عند ربط الخادم.'}
          </p>
        </div>
        <Button asChild className="bg-[var(--color-orange-dark)] hover:bg-[#9c3805]">
          <Link to={`/${locale}/request-quote`}>
            {copy[locale].quote}
            <ArrowRight className="size-4 rtl:rotate-180" />
          </Link>
        </Button>
      </Container>
    </section>
  );
}

export function PrivacyPage() {
  const locale = useLocale();
  if (!locale) return <Navigate to="/en" replace />;
  return (
    <>
      <Meta
        locale={locale}
        title={locale === 'en' ? 'Privacy notice' : 'إشعار الخصوصية'}
        description="Privacy notice pending legal review."
      />
      <PageIntro
        locale={locale}
        eyebrow={locale === 'en' ? 'Privacy' : 'الخصوصية'}
        title={
          locale === 'en'
            ? 'Privacy notice pending legal review.'
            : 'إشعار الخصوصية بانتظار المراجعة القانونية.'
        }
        body={
          locale === 'en'
            ? 'This preview does not submit or store public form data. A complete policy will be published before the server and analytics are enabled.'
            : 'هذه المعاينة لا ترسل أو تحفظ بيانات النماذج العامة. سيتم نشر سياسة كاملة قبل تفعيل الخادم وأدوات التحليل.'
        }
      />
    </>
  );
}
