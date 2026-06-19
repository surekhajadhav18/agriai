import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    if (form.password !== form.confirmPassword) return setError('Passwords must match.');
    try {
      await register(form);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    }
  };

  return (
    <main className="section grid min-h-[70vh] place-items-center">
      <form onSubmit={submit} className="panel w-full max-w-lg">
        <h1 className="text-3xl font-black text-forest dark:text-white">Register</h1>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <input className="input" required placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="input" required placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <input className="input sm:col-span-2" type="email" required placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className="input" type="password" required placeholder="Strong Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <input className="input" type="password" required placeholder="Confirm Password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} />
        </div>
        <button className="btn-primary mt-5 w-full" type="submit">Create Account</button>
        {error && <p className="mt-3 text-sm font-bold text-red-600">{error}</p>}
      </form>
    </main>
  );
}
