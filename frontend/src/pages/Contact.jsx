import { useState } from 'react';
import toast from 'react-hot-toast';
import { api, apiError } from '../services/api';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/contact/', form);
      toast.success(data.message);
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      toast.error(apiError(error, 'Message failed'));
    } finally {
      setLoading(false);
    }
  };
  return (
    <main className="page">
      <h1 className="text-4xl font-black">Contact AgriAI</h1>
      <form className="card mt-6 grid gap-4 p-6" onSubmit={submit}>
        <div className="grid gap-4 md:grid-cols-2">
          <input className="input" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="input" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <input className="input" placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
        <textarea className="input min-h-36" placeholder="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
        <button className="btn btn-primary w-fit" disabled={loading}>{loading ? 'Sending...' : 'Send Message'}</button>
      </form>
    </main>
  );
}
