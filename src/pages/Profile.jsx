import { useState } from 'react';
import { User, MapPin, Lock, Package } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';

const tabs = [
  { id: 'profile', label: 'Personal Details', icon: User },
  { id: 'address', label: 'Saved Addresses', icon: MapPin },
  { id: 'password', label: 'Change Password', icon: Lock },
];

export default function Profile() {
  const { user, dispatch } = useApp();
  const [tab, setTab] = useState('profile');
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '' });
  const [saved, setSaved] = useState(false);

  if (!user) return (
    <div className="text-center py-20">
      <p className="text-gray-400 mb-4">Please login to view your profile</p>
      <Link to="/login" className="btn-primary inline-block">Login</Link>
    </div>
  );

  const save = (e) => { e.preventDefault(); dispatch({ type: 'SET_USER', user: { ...user, ...form } }); setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold">{user.name?.[0]?.toUpperCase()}</div>
        <div>
          <h1 className="text-2xl font-bold">{user.name}</h1>
          <p className="text-gray-400">{user.email}</p>
        </div>
        <Link to="/orders" className="ml-auto flex items-center gap-2 border border-gray-200 dark:border-gray-700 px-4 py-2 rounded-lg text-sm hover:border-primary hover:text-primary transition-colors">
          <Package size={16} />My Orders
        </Link>
      </div>

      <div className="flex gap-6">
        {/* Sidebar */}
        <div className="w-48 shrink-0">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setTab(id)} className={`flex items-center gap-2 w-full text-left px-3 py-2.5 rounded-lg text-sm mb-1 transition-colors ${tab === id ? 'bg-primary/10 text-primary font-medium' : 'hover:bg-gray-50 dark:hover:bg-gray-800'}`}>
              <Icon size={16} />{label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 card p-5">
          {tab === 'profile' && (
            <form onSubmit={save}>
              <h2 className="font-semibold mb-4">Personal Details</h2>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-sm font-medium mb-1 block">Full Name</label><input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
                <div><label className="text-sm font-medium mb-1 block">Email</label><input className="input" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
                <div><label className="text-sm font-medium mb-1 block">Phone</label><input className="input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
              </div>
              <button type="submit" className="btn-primary mt-5">{saved ? '✅ Saved!' : 'Save Changes'}</button>
            </form>
          )}

          {tab === 'address' && (
            <div>
              <h2 className="font-semibold mb-4">Saved Addresses</h2>
              <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl p-8 text-center text-gray-400">
                <MapPin size={32} className="mx-auto mb-2 opacity-40" />
                <p className="text-sm">No saved addresses yet.</p>
                <Link to="/checkout" className="text-primary text-sm mt-2 inline-block hover:underline">Add address during checkout</Link>
              </div>
            </div>
          )}

          {tab === 'password' && (
            <form onSubmit={e => { e.preventDefault(); alert('Password changed successfully!'); }}>
              <h2 className="font-semibold mb-4">Change Password</h2>
              <div className="space-y-4 max-w-sm">
                <div><label className="text-sm font-medium mb-1 block">Current Password</label><input className="input" type="password" required /></div>
                <div><label className="text-sm font-medium mb-1 block">New Password</label><input className="input" type="password" required /></div>
                <div><label className="text-sm font-medium mb-1 block">Confirm New Password</label><input className="input" type="password" required /></div>
                <button type="submit" className="btn-primary">Update Password</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
