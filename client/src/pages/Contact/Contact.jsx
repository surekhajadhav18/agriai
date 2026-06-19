import { useState } from 'react';
import { publicApi } from '../../services/api.js';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setStatus('Saving request...');
    await publicApi.contact(form);
    setForm({ name: '', email: '', phone: '', message: '' });
    setStatus('Support request saved. Admin can view it in Contact Management.');
  };

  return (
    <main className="section grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
      <div>
        <h1 className="text-4xl font-black text-forest dark:text-white">Contact Support</h1>
        <p className="mt-4 text-slate-600 dark:text-slate-300">Send field questions, account issues, or model feedback. Every request is stored with date and time for admin follow-up.</p>
      </div>
      <form onSubmit={submit} className="panel grid gap-4">
        {['name', 'email', 'phone'].map((key) => <input key={key} className="input" required placeholder={key[0].toUpperCase() + key.slice(1)} type={key === 'email' ? 'email' : 'text'} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />)}
        <textarea className="input min-h-36" required placeholder="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
        <button className="btn-primary" type="submit">Submit Message</button>
        {status && <p className="text-sm font-semibold text-leaf">{status}</p>}
      </form>
    </main>
  );
}
