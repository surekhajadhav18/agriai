import { NavLink } from 'react-router-dom';
import { FiBarChart2, FiClock, FiGrid, FiHelpCircle, FiImage, FiSettings, FiUser } from 'react-icons/fi';

const items = [
  ['Dashboard', '/dashboard', FiGrid],
  ['New Prediction', '/prediction', FiImage],
  ['Prediction History', '/history', FiClock],
  ['Analytics', '/analytics', FiBarChart2],
  ['Contact Support', '/contact', FiHelpCircle],
  ['Profile', '/profile', FiUser],
  ['Settings', '/settings', FiSettings],
];

export default function DashboardLayout({ children, title, action }) {
  return (
    <main className="section grid gap-6 lg:grid-cols-[260px_1fr]">
      <aside className="panel h-fit">
        <div className="mb-4 text-sm font-black uppercase tracking-wide text-forest dark:text-mint">Workspace</div>
        <nav className="grid gap-1">
          {items.map(([label, to, Icon]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `sidebar-link ${isActive ? 'bg-mint text-forest dark:bg-white/10 dark:text-white' : ''}`}>
              <Icon /> {label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <section className="min-w-0">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-black text-forest dark:text-white">{title}</h1>
          {action}
        </div>
        {children}
      </section>
    </main>
  );
}
