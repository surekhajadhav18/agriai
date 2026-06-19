import { useEffect, useState } from 'react';
import { Route, Routes, Link } from 'react-router-dom';
import { FiBarChart2, FiInbox, FiSettings, FiUsers } from 'react-icons/fi';
import { adminApi } from '../../services/api.js';
import { DiseasePie, MonthlyChart } from '../../components/Charts/AppCharts.jsx';

function AdminShell({ children, title }) {
  return (
    <main className="section grid gap-6 lg:grid-cols-[260px_1fr]">
      <aside className="panel h-fit">
        <p className="mb-4 text-sm font-black uppercase text-forest dark:text-mint">Admin Panel</p>
        {[
          ['Dashboard', '/admin', FiBarChart2],
          ['Users', '/admin/users', FiUsers],
          ['Predictions', '/admin/predictions', FiBarChart2],
          ['Contacts', '/admin/contacts', FiInbox],
          ['Analytics', '/admin/analytics', FiBarChart2],
          ['Settings', '/admin/settings', FiSettings],
        ].map(([label, to, Icon]) => <Link key={to} className="sidebar-link" to={to}><Icon /> {label}</Link>)}
      </aside>
      <section><h1 className="mb-6 text-2xl font-black text-forest dark:text-white">{title}</h1>{children}</section>
    </main>
  );
}

function Overview() {
  const [data, setData] = useState(null);
  useEffect(() => { adminApi.overview().then(({ data }) => setData(data)).catch(() => setData(null)); }, []);
  const cards = [
    ['Total Users', data?.totalUsers || 0],
    ['Active Users', data?.activeUsers || 0],
    ['Total Predictions', data?.totalPredictions || 0],
    ['Total Contacts', data?.totalContacts || 0],
    ['Diseases Detected', data?.totalDiseases || 0],
  ];
  return (
    <AdminShell title="Admin Dashboard">
      <div className="grid gap-4 md:grid-cols-5">{cards.map(([label, value]) => <div key={label} className="panel"><p className="text-3xl font-black text-leaf">{value}</p><p className="text-sm">{label}</p></div>)}</div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2"><div className="panel"><MonthlyChart data={data?.dailyPredictions} /></div><div className="panel"><DiseasePie data={data?.diseaseStats} /></div></div>
      <div className="panel mt-6"><h2 className="font-black">Recent Activity Feed</h2><div className="mt-3 grid gap-2 text-sm">{(data?.activity || []).map((item, index) => <p key={index}>{item}</p>)}{!data?.activity?.length && <p>No recent activity.</p>}</div></div>
    </AdminShell>
  );
}

function Users() {
  const [rows, setRows] = useState([]);
  const [query, setQuery] = useState('');
  const load = () => adminApi.users({ q: query }).then(({ data }) => setRows(data.users || []));
  useEffect(() => { load(); }, []);
  const toggle = async (row) => { await adminApi.updateUser(row._id, { status: row.status === 'active' ? 'inactive' : 'active' }); load(); };
  const remove = async (id) => { await adminApi.deleteUser(id); load(); };
  return (
    <AdminShell title="User Management">
      <div className="panel">
        <div className="flex gap-3"><input className="input" placeholder="Search users" value={query} onChange={(e) => setQuery(e.target.value)} /><button className="btn-primary" onClick={load}>Search</button></div>
        <div className="mt-5 overflow-x-auto"><table className="w-full min-w-[760px] text-sm"><thead><tr className="text-left"><th>Name</th><th>Email</th><th>Phone</th><th>Status</th><th>Joined Date</th><th /></tr></thead><tbody>{rows.map((row) => <tr key={row._id} className="border-t dark:border-white/10"><td className="py-3">{row.name}</td><td>{row.email}</td><td>{row.phone}</td><td>{row.status}</td><td>{new Date(row.createdAt).toLocaleDateString()}</td><td className="flex gap-2 py-3"><button className="text-leaf" onClick={() => toggle(row)}>{row.status === 'active' ? 'Deactivate' : 'Activate'}</button><button className="text-red-600" onClick={() => remove(row._id)}>Delete</button></td></tr>)}</tbody></table></div>
      </div>
    </AdminShell>
  );
}

function Predictions() {
  const [rows, setRows] = useState([]);
  useEffect(() => { adminApi.predictions().then(({ data }) => setRows(data.predictions || [])); }, []);
  return (
    <AdminShell title="Prediction Management">
      <div className="panel overflow-x-auto"><table className="w-full min-w-[760px] text-sm"><thead><tr className="text-left"><th>User</th><th>Image</th><th>Disease</th><th>Accuracy</th><th>Status</th></tr></thead><tbody>{rows.map((row) => <tr key={row._id} className="border-t dark:border-white/10"><td className="py-3">{row.userId?.name || 'User'}</td><td>{row.imageUrl && <img alt="" src={row.imageUrl} className="h-12 w-12 rounded object-cover" />}</td><td>{row.disease}</td><td>{Math.round(row.accuracy)}%</td><td>{row.status}</td></tr>)}</tbody></table></div>
    </AdminShell>
  );
}

function Contacts() {
  const [rows, setRows] = useState([]);
  const load = () => adminApi.contacts().then(({ data }) => setRows(data.contacts || []));
  useEffect(() => { load(); }, []);
  const mark = async (id, status) => { await adminApi.updateContact(id, { status }); load(); };
  return (
    <AdminShell title="Contact Management">
      <div className="grid gap-3">{rows.map((row) => <div key={row._id} className="panel"><div className="flex flex-wrap justify-between gap-3"><div><h2 className="font-black">{row.name}</h2><p className="text-sm">{row.email} | {row.phone}</p><p className="mt-2">{row.message}</p><p className="mt-2 text-xs">{new Date(row.createdAt).toLocaleString()}</p></div><button className="btn-secondary" onClick={() => mark(row._id, row.status === 'resolved' ? 'pending' : 'resolved')}>{row.status}</button></div></div>)}</div>
    </AdminShell>
  );
}

function AdminSettings() {
  const [form, setForm] = useState({ siteName: 'AGRI-AI', theme: 'system', weatherApiKey: '', aiApiUrl: 'http://ai-model:5001' });
  const [saved, setSaved] = useState(false);
  const submit = async (event) => { event.preventDefault(); await adminApi.settings(form); setSaved(true); };
  return (
    <AdminShell title="System Settings">
      <form onSubmit={submit} className="panel grid gap-3">
        {Object.keys(form).map((key) => <input key={key} className="input" placeholder={key} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />)}
        <input className="input" type="file" accept="image/*" />
        <button className="btn-primary">Save Settings</button>
        {saved && <p className="text-sm text-leaf">Settings saved.</p>}
      </form>
    </AdminShell>
  );
}

export default function AdminDashboard() {
  return (
    <Routes>
      <Route index element={<Overview />} />
      <Route path="users" element={<Users />} />
      <Route path="predictions" element={<Predictions />} />
      <Route path="contacts" element={<Contacts />} />
      <Route path="analytics" element={<Overview />} />
      <Route path="settings" element={<AdminSettings />} />
    </Routes>
  );
}
