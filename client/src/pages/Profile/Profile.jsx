import { useState } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { authApi } from '../../services/api.js';

export default function Profile() {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', email: user?.email || '' });
  const [password, setPassword] = useState({ currentPassword: '', newPassword: '' });
  const [message, setMessage] = useState('');

  const save = async (event) => {
    event.preventDefault();
    const { data } = await authApi.updateProfile(form);
    setUser(data.user);
    setMessage('Profile updated.');
  };

  const changePassword = async (event) => {
    event.preventDefault();
    await authApi.changePassword(password);
    setPassword({ currentPassword: '', newPassword: '' });
    setMessage('Password changed.');
  };

  return (
    <DashboardLayout title="Profile">
      <div className="grid gap-4 lg:grid-cols-2">
        <form onSubmit={save} className="panel grid gap-3">
          <h2 className="font-black">Edit Profile</h2>
          <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <input className="input" type="file" accept="image/*" />
          <button className="btn-primary">Save Profile</button>
        </form>
        <form onSubmit={changePassword} className="panel grid gap-3">
          <h2 className="font-black">Change Password</h2>
          <input className="input" type="password" placeholder="Current Password" value={password.currentPassword} onChange={(e) => setPassword({ ...password, currentPassword: e.target.value })} />
          <input className="input" type="password" placeholder="New Password" value={password.newPassword} onChange={(e) => setPassword({ ...password, newPassword: e.target.value })} />
          <button className="btn-primary">Change Password</button>
          <div className="rounded-lg bg-emerald-50 p-4 dark:bg-white/10">Prediction Statistics: {user?.predictionCount || 0} saved records</div>
        </form>
      </div>
      {message && <p className="mt-4 text-sm font-bold text-leaf">{message}</p>}
    </DashboardLayout>
  );
}
