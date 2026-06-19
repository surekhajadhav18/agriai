import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { api, apiError } from '../services/api';
import { useAuth } from '../context/AuthContext';

export function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', form);
      login(data);
      toast.success(data.message);
      navigate('/dashboard');
    } catch (error) {
      toast.error(apiError(error, 'Login failed'));
    } finally {
      setLoading(false);
    }
  };
  return <AuthShell title="Login" submit={submit} loading={loading} button="Login" form={form} setForm={setForm} footer={<Link to="/register">Create an account</Link>} />;
}

export function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/register', form);
      toast.success(data.message);
      navigate('/login');
    } catch (error) {
      toast.error(apiError(error, 'Registration failed'));
    } finally {
      setLoading(false);
    }
  };
  return <AuthShell title="Register" submit={submit} loading={loading} button="Register" form={form} setForm={setForm} footer={<Link to="/login">Already have an account?</Link>} />;
}

function AuthShell({ title, submit, loading, button, form, setForm, footer }) {
  return (
    <main className="page grid place-items-center">
      <form className="card grid w-full max-w-md gap-4 p-6" onSubmit={submit}>
        <h1 className="text-3xl font-black">{title}</h1>
        {'name' in form && <input className="input" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />}
        <input className="input" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="input" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button className="btn btn-primary" disabled={loading}>{loading ? 'Please wait...' : button}</button>
        <p className="text-sm text-green-900">{footer}</p>
      </form>
    </main>
  );
}
