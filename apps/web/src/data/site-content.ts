export type Locale = 'en' | 'ar';

export interface Product {
  slug: string;
  category: 'fruits' | 'vegetables';
  name: Record<Locale, string>;
  summary: Record<Locale, string>;
  imagePosition: string;
  featured?: boolean;
}

export const products: Product[] = [
  {
    slug: 'oranges',
    category: 'fruits',
    name: { en: 'Oranges', ar: 'البرتقال' },
    summary: {
      en: 'Fresh citrus selected for commercial supply enquiries.',
      ar: 'حمضيات طازجة متاحة لاستفسارات التوريد التجاري.',
    },
    imagePosition: '16% 30%',
    featured: true,
  },
  {
    slug: 'grapes',
    category: 'fruits',
    name: { en: 'Grapes', ar: 'العنب' },
    summary: {
      en: 'Fresh table grapes with specifications confirmed per enquiry.',
      ar: 'عنب مائدة طازج تُحدَّد مواصفاته حسب طلب العميل.',
    },
    imagePosition: '49% 18%',
    featured: true,
  },
  {
    slug: 'pomegranates',
    category: 'fruits',
    name: { en: 'Pomegranates', ar: 'الرمان' },
    summary: {
      en: 'Carefully handled fruit for regional trade requirements.',
      ar: 'ثمار يتم التعامل معها بعناية لتلبية متطلبات التجارة الإقليمية.',
    },
    imagePosition: '85% 21%',
    featured: true,
  },
  {
    slug: 'tomatoes',
    category: 'vegetables',
    name: { en: 'Tomatoes', ar: 'الطماطم' },
    summary: {
      en: 'Fresh tomatoes prepared around agreed commercial needs.',
      ar: 'طماطم طازجة تُجهّز وفق الاحتياجات التجارية المتفق عليها.',
    },
    imagePosition: '50% 48%',
    featured: true,
  },
  {
    slug: 'bell-peppers',
    category: 'vegetables',
    name: { en: 'Bell Peppers', ar: 'الفلفل الحلو' },
    summary: {
      en: 'Green peppers for wholesale and import-export enquiries.',
      ar: 'فلفل أخضر لاستفسارات الجملة والاستيراد والتصدير.',
    },
    imagePosition: '77% 49%',
  },
  {
    slug: 'cucumbers',
    category: 'vegetables',
    name: { en: 'Cucumbers', ar: 'الخيار' },
    summary: {
      en: 'Fresh cucumbers with packing options confirmed on request.',
      ar: 'خيار طازج مع تأكيد خيارات التعبئة عند الطلب.',
    },
    imagePosition: '15% 66%',
  },
  {
    slug: 'potatoes',
    category: 'vegetables',
    name: { en: 'Potatoes', ar: 'البطاطس' },
    summary: {
      en: 'Commercial supply enquiries welcomed for fresh potatoes.',
      ar: 'نرحب باستفسارات التوريد التجاري للبطاطس الطازجة.',
    },
    imagePosition: '48% 82%',
  },
  {
    slug: 'onions',
    category: 'vegetables',
    name: { en: 'Onions', ar: 'البصل' },
    summary: {
      en: 'Fresh onions sourced around confirmed order requirements.',
      ar: 'بصل طازج يتم توفيره وفق متطلبات الطلب المؤكدة.',
    },
    imagePosition: '82% 80%',
  },
];

export const copy = {
  en: {
    dir: 'ltr' as const,
    language: 'العربية',
    nav: {
      home: 'Home',
      about: 'About',
      products: 'Products',
      trade: 'Import & Export',
      quality: 'Quality',
      contact: 'Contact',
    },
    quote: 'Request a quote',
    heroEyebrow: 'Fresh produce. Responsible trade.',
    heroTitle: 'From trusted supply to confident delivery.',
    heroBody:
      'AL-AIBTIKAR supports agricultural import and export enquiries with clear communication, careful handling and trade-focused service.',
    explore: 'Explore products',
    process: 'How we work',
    seed: 'Preview content',
  },
  ar: {
    dir: 'rtl' as const,
    language: 'English',
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      products: 'المنتجات',
      trade: 'الاستيراد والتصدير',
      quality: 'الجودة',
      contact: 'تواصل معنا',
    },
    quote: 'اطلب عرض سعر',
    heroEyebrow: 'منتجات طازجة. تجارة مسؤولة.',
    heroTitle: 'من التوريد الموثوق إلى التسليم بثقة.',
    heroBody:
      'تدعم الابتكار استفسارات استيراد وتصدير المنتجات الزراعية بتواصل واضح وعناية في التعامل وخدمة تركز على متطلبات التجارة.',
    explore: 'استكشف المنتجات',
    process: 'كيف نعمل',
    seed: 'محتوى تجريبي',
  },
};

export function isLocale(value: string | undefined): value is Locale {
  return value === 'en' || value === 'ar';
}
