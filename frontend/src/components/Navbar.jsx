import { Link, NavLink, useNavigate } from 'react-router-dom';
import Logo from './Logo';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const doLogout = () => {
    logout();
    navigate('/');
  };
  return (
    <header className="fixed left-0 right-0 top-0 z-40 border-b border-green-900/10 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-[min(1180px,calc(100%-32px))] items-center justify-between gap-4">
        <Link to="/"><Logo /></Link>
        <nav className="hidden items-center gap-1 md:flex">
          {['/', '/about', '/dashboard', '/predict', '/contact'].map((to) => (
            <NavLink key={to} className="nav-link" to={to}>{to === '/' ? 'Home' : to.slice(1)[0].toUpperCase() + to.slice(2)}</NavLink>
          ))}
        </nav>
        {user ? <button className="btn btn-secondary" onClick={doLogout}>Logout</button> : <Link className="btn btn-primary" to="/login">Login</Link>}
      </div>
    </header>
  );
}
