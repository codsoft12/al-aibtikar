import {
  Activity,
  BarChart3,
  Boxes,
  FileText,
  Image,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Tags,
  Users,
  X,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import {
  Link,
  Navigate,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
  useParams,
} from 'react-router-dom';

import { Button } from '@/components/ui/button';
import { Input, Label } from '@/components/ui/form-controls';
import { PageTransition, Reveal, StaggerContainer, StaggerItem } from '@/components/motion/Motion';
import { cn } from '@/lib/cn';
import { useAdminPreviewStore } from '@/stores/admin-preview-store';

const modules = [
  { path: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: 'products', label: 'Products', icon: Package },
  { path: 'categories', label: 'Categories', icon: Tags },
  { path: 'pages', label: 'Pages', icon: FileText },
  { path: 'services', label: 'Services', icon: Boxes },
  { path: 'media', label: 'Media', icon: Image },
  { path: 'seo', label: 'SEO', icon: BarChart3 },
  { path: 'inquiries', label: 'Inquiries', icon: Inbox },
  { path: 'quotes', label: 'Quote requests', icon: FileText },
  { path: 'users', label: 'Users', icon: Users },
  { path: 'settings', label: 'Settings', icon: Settings },
  { path: 'activity-logs', label: 'Activity logs', icon: Activity },
] as const;

export function AdminLoginPage() {
  const navigate = useNavigate();
  const enter = useAdminPreviewStore((state) => state.enterPreview);
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <Helmet>
        <title>Admin preview | AL-AIBTIKAR</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <section className="hidden bg-[var(--color-brand-green-dark)] p-16 text-white lg:flex lg:flex-col lg:justify-between">
        <img
          src="/images/brand/al-aibtikar-logo-transparent.png"
          alt="AL-AIBTIKAR"
          className="w-80 object-contain"
        />
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-brand-orange)]">
            Content workspace
          </p>
          <h1 className="mt-5 max-w-xl text-5xl font-black leading-tight">
            Manage the website before the server goes live.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/65">
            This is a frontend-only preview. Changes live in browser memory and reset when the page
            reloads.
          </p>
        </div>
      </section>
      <section className="flex items-center justify-center bg-[var(--color-surface-soft)] p-6">
        <div className="w-full max-w-md rounded-3xl border border-[var(--color-border)] bg-white p-8 shadow-xl sm:p-10">
          <div className="grid size-12 place-items-center rounded-2xl bg-[var(--color-brand-green)] text-white">
            <ShieldCheck />
          </div>
          <h2 className="mt-6 text-3xl font-black text-[var(--color-brand-green-dark)]">
            Admin preview
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Secure authentication will be implemented with the database and server. No credentials
            are accepted or stored at this stage.
          </p>
          <div className="mt-7 rounded-xl bg-amber-50 p-4 text-sm font-medium text-amber-900">
            Preview content only — not a secure login.
          </div>
          <Button
            className="mt-7 w-full"
            onClick={() => {
              enter();
              navigate('/admin/dashboard');
            }}
          >
            Enter frontend preview
          </Button>
          <Link
            to="/en"
            className="mt-5 block text-center text-sm font-semibold text-[var(--color-brand-green)]"
          >
            Return to website
          </Link>
        </div>
      </section>
    </main>
  );
}

export function AdminLayout() {
  const access = useAdminPreviewStore((state) => state.previewAccess);
  const leave = useAdminPreviewStore((state) => state.leavePreview);
  const [mobile, setMobile] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  if (!access) return <Navigate to="/admin/login" replace />;
  const sidebar = (
    <>
      <div className="flex h-[5.25rem] items-center border-b border-white/10 px-5">
        <img
          src="/images/brand/al-aibtikar-logo-transparent.png"
          alt="AL-AIBTIKAR"
          className="h-12 w-full object-contain"
        />
      </div>
      <motion.nav
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45 }}
        className="flex-1 overflow-y-auto p-3"
        aria-label="Admin navigation"
      >
        {modules.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={`/admin/${path}`}
            onClick={() => setMobile(false)}
            className={({ isActive }) =>
              cn(
                'mb-1 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition',
                isActive
                  ? 'bg-white text-[var(--color-brand-green-dark)]'
                  : 'text-white/65 hover:bg-white/10 hover:text-white',
              )
            }
          >
            <Icon className="size-4" />
            {label}
          </NavLink>
        ))}
      </motion.nav>
      <div className="border-t border-white/10 p-3">
        <button
          onClick={() => {
            leave();
            navigate('/admin/login');
          }}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white/65 hover:bg-white/10 hover:text-white"
        >
          <LogOut className="size-4" />
          Exit preview
        </button>
      </div>
    </>
  );
  return (
    <div className="min-h-screen bg-[#f5f7f5]">
      <Helmet>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <aside className="fixed inset-y-0 start-0 z-40 hidden w-72 flex-col bg-[var(--color-brand-green-dark)] lg:flex">
        {sidebar}
      </aside>
      {mobile && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            className="absolute inset-0 bg-black/45"
            onClick={() => setMobile(false)}
            aria-label="Close menu"
          />
          <aside className="relative flex h-full w-72 flex-col bg-[var(--color-brand-green-dark)]">
            {sidebar}
          </aside>
        </div>
      )}
      <div className="lg:ms-72">
        <header className="sticky top-0 z-30 flex min-h-[5.25rem] items-center justify-between border-b border-[var(--color-border)] bg-white/95 px-5 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobile(true)}
              className="grid size-10 place-items-center rounded-xl border lg:hidden"
            >
              <Menu className="size-5" />
            </button>
            <div>
              <p className="text-sm font-bold text-[var(--color-brand-green-dark)]">Frontend CMS</p>
              <p className="text-xs text-slate-500">Seed data · browser memory only</p>
            </div>
          </div>
          <Link to="/en" className="text-sm font-bold text-[var(--color-brand-green)]">
            View website
          </Link>
        </header>
        <main className="p-5 sm:p-8">
          <PageTransition key={location.pathname}>
            <Outlet />
          </PageTransition>
        </main>
      </div>
    </div>
  );
}

export function AdminDashboard() {
  const records = useAdminPreviewStore((state) => state.records);
  const cards = [
    { label: 'Seed products', value: records.products?.length ?? 0, icon: Package },
    {
      label: 'Draft content',
      value: Object.values(records)
        .flat()
        .filter((item) => item.status === 'Draft').length,
      icon: FileText,
    },
    { label: 'Generated images', value: 3, icon: Image },
    { label: 'Server connections', value: 0, icon: ShieldCheck },
  ];
  return (
    <>
      <AdminHeader
        title="Dashboard"
        description="A complete frontend preview of the content workspace."
      />
      <StaggerContainer className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, icon: Icon }) => (
          <StaggerItem
            key={label}
            className="rounded-2xl border border-[var(--color-border)] bg-white p-6"
          >
            <div className="flex items-center justify-between">
              <span className="grid size-11 place-items-center rounded-xl bg-[var(--color-surface-soft)] text-[var(--color-brand-green)]">
                <Icon className="size-5" />
              </span>
              <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
                Preview
              </span>
            </div>
            <p className="mt-6 text-4xl font-black text-[var(--color-brand-green-dark)]">{value}</p>
            <p className="mt-1 text-sm text-slate-500">{label}</p>
          </StaggerItem>
        ))}
      </StaggerContainer>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <Reveal className="rounded-2xl border bg-white p-6">
          <h2 className="text-lg font-bold text-[var(--color-brand-green-dark)]">
            Frontend readiness
          </h2>
          <div className="mt-6 grid gap-5">
            {[
              ['Public bilingual pages', 100],
              ['Catalog and product views', 100],
              ['Admin interface', 100],
              ['Database and server', 0],
            ].map(([label, value]) => (
              <div key={label}>
                <div className="flex justify-between text-sm">
                  <span className="font-semibold">{label}</span>
                  <span>{value}%</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[var(--color-brand-green)]"
                    style={{ width: `${value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal
          direction="right"
          className="rounded-2xl bg-[var(--color-brand-green-dark)] p-6 text-white"
        >
          <h2 className="text-lg font-bold">Next phase</h2>
          <p className="mt-3 text-sm leading-6 text-white/65">
            After frontend approval, connect PostgreSQL, Prisma, API routes, secure authentication,
            uploads and persistent form submissions.
          </p>
        </Reveal>
      </div>
    </>
  );
}

export function AdminModulePage() {
  const { module = 'products' } = useParams();
  const config = modules.find((item) => item.path === module);
  const records = useAdminPreviewStore((state) => state.records[module] ?? []);
  const add = useAdminPreviewStore((state) => state.addRecord);
  const toggle = useAdminPreviewStore((state) => state.toggleRecord);
  const remove = useAdminPreviewStore((state) => state.removeRecord);
  const [search, setSearch] = useState('');
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState('');
  const filtered = useMemo(
    () => records.filter((record) => record.title.toLowerCase().includes(search.toLowerCase())),
    [records, search],
  );
  if (!config) return <Navigate to="/admin/dashboard" replace />;
  return (
    <>
      <AdminHeader
        title={config.label}
        description={`Manage ${config.label.toLowerCase()} with frontend seed data until the server is connected.`}
        action={
          <Button onClick={() => setAdding(true)}>
            <Plus className="size-4" />
            Add seed record
          </Button>
        }
      />
      <Reveal className="rounded-2xl border border-[var(--color-border)] bg-white">
        <div className="flex flex-col gap-4 border-b p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search className="absolute start-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={`Search ${config.label.toLowerCase()}`}
              className="ps-11"
            />
          </div>
          <span className="text-sm text-slate-500">{filtered.length} records</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-start">
            <thead>
              <tr className="border-b bg-slate-50 text-start text-xs uppercase tracking-wider text-slate-500">
                <th className="px-6 py-4 text-start">Name</th>
                <th className="px-6 py-4 text-start">Type</th>
                <th className="px-6 py-4 text-start">Status</th>
                <th className="px-6 py-4 text-start">Updated</th>
                <th className="px-6 py-4 text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((record) => (
                <tr key={record.id} className="border-b last:border-0">
                  <td className="px-6 py-4 font-bold text-[var(--color-brand-green-dark)]">
                    {record.title}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{record.subtitle}</td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => toggle(module, record.id)}
                      className={cn(
                        'rounded-full px-3 py-1 text-xs font-bold',
                        record.status === 'Published'
                          ? 'bg-green-50 text-green-700'
                          : record.status === 'Draft'
                            ? 'bg-amber-50 text-amber-800'
                            : 'bg-slate-100 text-slate-600',
                      )}
                    >
                      {record.status}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{record.updated}</td>
                  <td className="px-6 py-4 text-end">
                    <button
                      onClick={() => remove(module, record.id)}
                      className="text-sm font-bold text-red-600"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
      {adding && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-black/45 p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.form
            onSubmit={(event) => {
              event.preventDefault();
              if (title.trim()) {
                add(module, title.trim());
                setTitle('');
                setAdding(false);
              }
            }}
            className="w-full max-w-lg rounded-3xl bg-white p-7 shadow-2xl"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.28 }}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-[var(--color-brand-green-dark)]">
                Add seed record
              </h2>
              <button
                type="button"
                onClick={() => setAdding(false)}
                className="grid size-10 place-items-center rounded-xl hover:bg-slate-100"
              >
                <X className="size-5" />
              </button>
            </div>
            <p className="mt-2 text-sm text-slate-500">
              This record exists only in browser memory.
            </p>
            <div className="mt-6">
              <Label>Record name</Label>
              <Input
                autoFocus
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                required
              />
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <Button type="button" variant="outline" onClick={() => setAdding(false)}>
                Cancel
              </Button>
              <Button type="submit">Add record</Button>
            </div>
          </motion.form>
        </motion.div>
      )}
    </>
  );
}

function AdminHeader({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--color-brand-orange)]">
          AL-AIBTIKAR CMS
        </p>
        <h1 className="mt-2 text-3xl font-black text-[var(--color-brand-green-dark)]">{title}</h1>
        <p className="mt-2 text-sm text-slate-500">{description}</p>
      </div>
      {action}
    </div>
  );
}
