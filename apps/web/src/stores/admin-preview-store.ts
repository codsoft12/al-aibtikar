import { create } from 'zustand';

export interface AdminRecord {
  id: string;
  title: string;
  subtitle: string;
  status: 'Published' | 'Draft' | 'New' | 'Reviewed';
  updated: string;
}

interface AdminPreviewState {
  previewAccess: boolean;
  records: Record<string, AdminRecord[]>;
  enterPreview: () => void;
  leavePreview: () => void;
  addRecord: (module: string, title: string) => void;
  toggleRecord: (module: string, id: string) => void;
  removeRecord: (module: string, id: string) => void;
}

const seed = (titles: string[], subtitle: string): AdminRecord[] =>
  titles.map((title, index) => ({
    id: `${subtitle}-${index + 1}`,
    title,
    subtitle,
    status: index % 3 === 0 ? 'Draft' : 'Published',
    updated: 'Seed data',
  }));

export const useAdminPreviewStore = create<AdminPreviewState>((set) => ({
  previewAccess: false,
  records: {
    products: seed(
      [
        'Oranges',
        'Grapes',
        'Pomegranates',
        'Tomatoes',
        'Bell Peppers',
        'Cucumbers',
        'Potatoes',
        'Onions',
      ],
      'Product',
    ),
    categories: seed(['Fresh Fruits', 'Fresh Vegetables'], 'Category'),
    pages: seed(['Home', 'About', 'Quality', 'Contact', 'Privacy'], 'Page'),
    services: seed(
      ['Import coordination', 'Export coordination', 'Packing support', 'Logistics follow-up'],
      'Service',
    ),
    media: seed(
      ['Hero produce export', 'Product collection', 'Quality control', 'Company logo'],
      'Media',
    ),
    seo: seed(['English site defaults', 'Arabic site defaults', 'Product metadata'], 'SEO profile'),
    inquiries: [
      {
        id: 'inquiry-1',
        title: 'No submitted inquiries',
        subtitle: 'Server connection pending',
        status: 'Reviewed',
        updated: 'Preview only',
      },
    ],
    quotes: [
      {
        id: 'quote-1',
        title: 'No submitted quote requests',
        subtitle: 'Server connection pending',
        status: 'Reviewed',
        updated: 'Preview only',
      },
    ],
    users: [
      {
        id: 'user-1',
        title: 'Administrator account',
        subtitle: 'Created during server setup',
        status: 'Draft',
        updated: 'Not configured',
      },
    ],
    settings: seed(
      ['Company profile', 'Contact details', 'Social links', 'Trade preferences'],
      'Setting group',
    ),
    'activity-logs': [
      {
        id: 'log-1',
        title: 'Frontend preview initialized',
        subtitle: 'Local browser only',
        status: 'Reviewed',
        updated: 'Current session',
      },
    ],
  },
  enterPreview: () => set({ previewAccess: true }),
  leavePreview: () => set({ previewAccess: false }),
  addRecord: (module, title) =>
    set((state) => ({
      records: {
        ...state.records,
        [module]: [
          {
            id: `${module}-${Date.now()}`,
            title,
            subtitle: 'Locally added seed record',
            status: 'Draft',
            updated: 'Just now',
          },
          ...(state.records[module] ?? []),
        ],
      },
    })),
  toggleRecord: (module, id) =>
    set((state) => ({
      records: {
        ...state.records,
        [module]: (state.records[module] ?? []).map((record) =>
          record.id === id
            ? {
                ...record,
                status: record.status === 'Published' ? 'Draft' : 'Published',
                updated: 'Just now',
              }
            : record,
        ),
      },
    })),
  removeRecord: (module, id) =>
    set((state) => ({
      records: {
        ...state.records,
        [module]: (state.records[module] ?? []).filter((record) => record.id !== id),
      },
    })),
}));
