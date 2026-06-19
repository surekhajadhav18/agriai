import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa';

const links = ['Home', 'About', 'Prediction', 'Analytics', 'Contact'];

export default function Footer() {
  return (
    <footer className="border-t border-emerald-900/10 bg-white/70 dark:border-white/10 dark:bg-white/5">
      <div className="section grid gap-8 md:grid-cols-4">
        <div>
          <h2 className="text-xl font-black text-forest dark:text-white">AGRI-AI</h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">CNN-powered crop disease intelligence for faster field decisions.</p>
        </div>
        <div>
          <h3 className="font-bold">Quick Links</h3>
          <div className="mt-3 grid gap-2 text-sm">
            {links.map((label) => <Link key={label} to={label === 'Home' ? '/' : `/${label.toLowerCase()}`}>{label}</Link>)}
          </div>
        </div>
        <div>
          <h3 className="font-bold">Support</h3>
          <div className="mt-3 grid gap-2 text-sm">
            <Link to="/contact">Help Center</Link>
            <Link to="/about">FAQ</Link>
            <a href="mailto:support@agriai.local">Email Support</a>
          </div>
        </div>
        <div>
          <h3 className="font-bold">Social</h3>
          <div className="mt-3 flex gap-2">
            {[FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn].map((Icon, index) => (
              <a key={index} href="/" className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-mint text-forest dark:bg-white/10 dark:text-white" aria-label="Social link"><Icon /></a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-emerald-900/10 py-4 text-center text-sm text-slate-600 dark:border-white/10 dark:text-slate-300">Copyright AGRI-AI. All Rights Reserved.</div>
    </footer>
  );
}
