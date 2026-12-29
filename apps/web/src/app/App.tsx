import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import { SiteLayout } from '@/components/site/SiteLayout';
import { NotFoundPage } from '@/routes/NotFoundPage';
import {
  FormPage,
  HomePage,
  InfoPage,
  PrivacyPage,
  ProductDetailPage,
  ProductsPage,
} from '@/routes/public/PublicPages';

const AdminLoginPage = lazy(() =>
  import('@/routes/admin/AdminPages').then((module) => ({ default: module.AdminLoginPage })),
);
const AdminLayout = lazy(() =>
  import('@/routes/admin/AdminPages').then((module) => ({ default: module.AdminLayout })),
);
const AdminDashboard = lazy(() =>
  import('@/routes/admin/AdminPages').then((module) => ({ default: module.AdminDashboard })),
);
const AdminModulePage = lazy(() =>
  import('@/routes/admin/AdminPages').then((module) => ({ default: module.AdminModulePage })),
);

export function App() {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-screen place-items-center bg-[var(--color-surface-soft)] text-sm font-semibold text-[var(--color-brand-green)]">
          Loading AL-AIBTIKAR…
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<Navigate to="/en" replace />} />
        <Route path="/:locale" element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<InfoPage page="about" />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="products/:slug" element={<ProductDetailPage />} />
          <Route path="import-export" element={<InfoPage page="import-export" />} />
          <Route path="quality" element={<InfoPage page="quality" />} />
          <Route path="contact" element={<FormPage kind="contact" />} />
          <Route path="request-quote" element={<FormPage kind="quote" />} />
          <Route path="privacy" element={<PrivacyPage />} />
        </Route>
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path=":module" element={<AdminModulePage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
