import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { authApi } from '../../services/api.js';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '', remember: true });
  const [error, setError] = useState('');
  const [resetMessage, setResetMessage] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      const user = await login({ email: form.email, password: form.password }, form.remember);
      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
    } catch {
      setError('Invalid credentials or inactive account.');
    }
  };

  const forgotPassword = async () => {
    if (!form.email) {
      setResetMessage('Enter your email first.');
      return;
    }
    const { data } = await authApi.forgotPassword(form.email);
    setResetMessage(data.resetToken ? `Reset token: ${data.resetToken}` : data.message);
  };

  return (
    <main className="section grid min-h-[70vh] place-items-center">
      <form onSubmit={submit} className="panel w-full max-w-md">
        <h1 className="text-3xl font-black text-forest dark:text-white">Login</h1>
        <input className="input mt-5" type="email" required placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="input mt-3" type="password" required placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <label className="mt-3 flex items-center gap-2 text-sm"><input type="checkbox" checked={form.remember} onChange={(e) => setForm({ ...form, remember: e.target.checked })} /> Remember Me</label>
        <button className="btn-primary mt-5 w-full" type="submit">Login</button>
        <div className="mt-4 flex justify-between text-sm"><Link to="/register">Create account</Link><button type="button" onClick={forgotPassword}>Forgot Password</button></div>
        {resetMessage && <p className="mt-3 text-sm font-semibold text-leaf">{resetMessage}</p>}
        {error && <p className="mt-3 text-sm font-bold text-red-600">{error}</p>}
      </form>
    </main>
  );
}
