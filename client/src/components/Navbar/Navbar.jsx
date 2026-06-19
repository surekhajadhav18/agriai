import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiLogOut, FiMenu, FiX } from 'react-icons/fi';
import logo from '../../assets/logo.svg';
import { useAuth } from '../../context/AuthContext.jsx';
import ThemeToggle from '../ThemeToggle/ThemeToggle.jsx';
import WeatherWidget from '../Weather/WeatherWidget.jsx';

const publicLinks = [
  ['Home', '/'],
  ['About', '/about'],
  ['Prediction', '/prediction'],
  ['Analytics', '/analytics'],
  ['Contact', '/contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-900/10 bg-[#f6faf7]/92 backdrop-blur dark:border-white/10 dark:bg-[#071712]/92">
      <div className="hidden border-b border-emerald-900/10 px-4 py-2 dark:border-white/10 md:block">
        <div className="mx-auto max-w-7xl"><WeatherWidget /></div>
      </div>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="AGRI-AI" className="h-11 w-36 object-contain" />
        </Link>
        <div className="hidden items-center gap-1 lg:flex">
          {publicLinks.map(([label, to]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `rounded-md px-3 py-2 text-sm font-semibold ${isActive ? 'bg-mint text-forest dark:bg-white/10 dark:text-white' : 'text-slate-700 hover:bg-white/100 dark:text-slate-200 dark:hover:bg-white/10'}`}>
              {label}
            </NavLink>
          ))}
          {user?.role === 'admin' && <NavLink to="/admin" className="rounded-md px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-white/100 dark:text-slate-200 dark:hover:bg-white/10">Admin</NavLink>}
        </div>
        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          {user ? (
            <>
              <Link to="/dashboard" className="btn-secondary">Dashboard</Link>
              <Link to="/profile" className="btn-secondary">Profile</Link>
              <button type="button" onClick={onLogout} className="btn-primary"><FiLogOut /> Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary">Login</Link>
              <Link to="/register" className="btn-primary">Register</Link>
            </>
          )}
        </div>
        <button type="button" className="btn-secondary lg:hidden" onClick={() => setOpen((value) => !value)} aria-label="Toggle navigation">
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-emerald-900/10 px-4 pb-4 dark:border-white/10 lg:hidden">
          <div className="mb-3 md:hidden"><WeatherWidget /></div>
          <div className="grid gap-2">
            {publicLinks.map(([label, to]) => <Link key={to} to={to} onClick={() => setOpen(false)} className="sidebar-link">{label}</Link>)}
            {user?.role === 'admin' && <Link to="/admin" onClick={() => setOpen(false)} className="sidebar-link">Admin</Link>}
            {user ? <button type="button" onClick={onLogout} className="btn-primary">Logout</button> : <Link to="/login" className="btn-primary">Login</Link>}
          </div>
        </div>
      )}
    </header>
  );
}
