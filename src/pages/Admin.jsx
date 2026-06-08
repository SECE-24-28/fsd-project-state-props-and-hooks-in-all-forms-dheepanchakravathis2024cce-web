import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BarChart2, Package, ShoppingBag, Users, TrendingUp, Plus, Edit2, Trash2, ChevronDown, Check, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { products as allProducts } from '../data/products';

const statCards = (orders, products, users) => [
  { label: 'Total Revenue', value: `₹${orders.reduce((s, o) => s + o.total, 0).toLocaleString()}`, icon: TrendingUp, color: 'bg-green-500', change: '+12%' },
  { label: 'Total Orders', value: orders.length, icon: ShoppingBag, color: 'bg-blue-500', change: '+8%' },
  { label: 'Total Products', value: products.length, icon: Package, color: 'bg-orange-500', change: '+2%' },
  { label: 'Total Users', value: users, icon: Users, color: 'bg-purple-500', change: '+5%' },
];

const tabs = ['Dashboard', 'Products', 'Orders', 'Users'];

const mockUsers = [
  { id: 1, name: 'Priya Sharma', email: 'priya@email.com', orders: 5, joined: 'Jan 2024', blocked: false },
  { id: 2, name: 'Rahul Mehta', email: 'rahul@email.com', orders: 3, joined: 'Feb 2024', blocked: false },
  { id: 3, name: 'Ananya Singh', email: 'ananya@email.com', orders: 8, joined: 'Dec 2023', blocked: false },
];

export default function Admin() {
  const { user, orders } = useApp();
  const navigate = useNavigate();
  const [tab, setTab] = useState('Dashboard');
  const [localProducts, setLocalProducts] = useState(allProducts);
  const [users, setUsers] = useState(mockUsers);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editId, setEditId] = useState(null);

  if (!user?.isAdmin) return (
    <div className="text-center py-20">
      <p className="text-gray-400 mb-4">Access denied. Admin only.</p>
      <Link to="/" className="btn-primary inline-block">Go Home</Link>
    </div>
  );

  const stats = statCards(orders, localProducts, mockUsers.length + 1);

  const deleteProduct = (id) => setLocalProducts(p => p.filter(x => x.id !== id));
  const toggleBlock = (id) => setUsers(us => us.map(u => u.id === id ? { ...u, blocked: !u.blocked } : u));

  const orderStatusColors = {
    Confirmed: 'bg-blue-100 text-blue-700', Processing: 'bg-yellow-100 text-yellow-700',
    Shipped: 'bg-orange-100 text-orange-700', Delivered: 'bg-green-100 text-green-700', Cancelled: 'bg-red-100 text-red-700',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-400 text-sm">Welcome back, {user.name}</p>
        </div>
        <Link to="/" className="text-sm text-primary hover:underline">← Back to Store</Link>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl mb-6 w-fit">
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${tab === t ? 'bg-white dark:bg-gray-700 shadow text-primary' : 'text-gray-500 hover:text-gray-700'}`}>{t}</button>
        ))}
      </div>

      {/* Dashboard */}
      {tab === 'Dashboard' && (
        <div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map(({ label, value, icon: Icon, color, change }) => (
              <div key={label} className="card p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center`}><Icon size={20} className="text-white" /></div>
                  <span className="text-green-500 text-xs font-medium bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full">{change}</span>
                </div>
                <p className="text-2xl font-bold">{value}</p>
                <p className="text-xs text-gray-400 mt-0.5">{label}</p>
              </div>
            ))}
          </div>

          {/* Recent Orders */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold flex items-center gap-2"><BarChart2 size={18} className="text-primary" />Recent Orders</h2>
              <button onClick={() => setTab('Orders')} className="text-sm text-primary hover:underline">View all</button>
            </div>
            {orders.length === 0 ? (
              <p className="text-gray-400 text-sm text-center py-8">No orders yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="text-left text-gray-400 text-xs uppercase border-b dark:border-gray-700">
                    <th className="pb-2">Order ID</th><th className="pb-2">Date</th><th className="pb-2">Amount</th><th className="pb-2">Status</th>
                  </tr></thead>
                  <tbody className="divide-y dark:divide-gray-800">
                    {orders.slice(0, 5).map(o => (
                      <tr key={o.id} className="py-2">
                        <td className="py-2 font-medium">{o.id}</td>
                        <td className="py-2 text-gray-500">{o.date}</td>
                        <td className="py-2 font-medium">₹{o.total.toLocaleString()}</td>
                        <td className="py-2"><span className={`badge ${orderStatusColors[o.status]}`}>{o.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Products */}
      {tab === 'Products' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Products ({localProducts.length})</h2>
            <button onClick={() => setShowAddModal(true)} className="btn-primary flex items-center gap-2 text-sm py-2"><Plus size={16} />Add Product</button>
          </div>
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="text-left text-gray-400 text-xs uppercase bg-gray-50 dark:bg-gray-800">
                  {['Product', 'Category', 'Price', 'Stock', 'Actions'].map(h => <th key={h} className="px-4 py-3">{h}</th>)}
                </tr></thead>
                <tbody className="divide-y dark:divide-gray-800">
                  {localProducts.map(p => (
                    <tr key={p.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img src={p.image} className="w-10 h-10 rounded object-cover" alt={p.name} />
                          <span className="font-medium">{p.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-500 capitalize">{p.category}</td>
                      <td className="px-4 py-3 font-medium text-primary">₹{p.price.toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <span className={`badge ${p.stock > 20 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{p.stock}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button className="p-1.5 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-blue-500 rounded"><Edit2 size={14} /></button>
                          <button onClick={() => deleteProduct(p.id)} className="p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 rounded"><Trash2 size={14} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Orders */}
      {tab === 'Orders' && (
        <div>
          <h2 className="font-semibold mb-4">All Orders ({orders.length})</h2>
          {orders.length === 0 ? (
            <div className="card p-12 text-center text-gray-400">No orders placed yet.</div>
          ) : (
            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="text-left text-gray-400 text-xs uppercase bg-gray-50 dark:bg-gray-800">
                    {['Order ID', 'Date', 'Items', 'Amount', 'Payment', 'Status', 'Update'].map(h => <th key={h} className="px-4 py-3">{h}</th>)}
                  </tr></thead>
                  <tbody className="divide-y dark:divide-gray-800">
                    {orders.map(o => (
                      <tr key={o.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                        <td className="px-4 py-3 font-medium">{o.id}</td>
                        <td className="px-4 py-3 text-gray-500">{o.date}</td>
                        <td className="px-4 py-3">{o.items?.length || 0} items</td>
                        <td className="px-4 py-3 font-medium">₹{o.total?.toLocaleString()}</td>
                        <td className="px-4 py-3 text-gray-500 uppercase text-xs">{o.payment}</td>
                        <td className="px-4 py-3"><span className={`badge ${orderStatusColors[o.status]}`}>{o.status}</span></td>
                        <td className="px-4 py-3">
                          <div className="relative inline-block">
                            <select className="text-xs border border-gray-200 dark:border-gray-700 rounded px-2 py-1 bg-transparent" defaultValue={o.status}>
                              {['Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Users */}
      {tab === 'Users' && (
        <div>
          <h2 className="font-semibold mb-4">Manage Users ({users.length + 1})</h2>
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="text-left text-gray-400 text-xs uppercase bg-gray-50 dark:bg-gray-800">
                  {['User', 'Email', 'Orders', 'Joined', 'Status', 'Action'].map(h => <th key={h} className="px-4 py-3">{h}</th>)}
                </tr></thead>
                <tbody className="divide-y dark:divide-gray-800">
                  {[{ id: 0, name: user.name, email: user.email, orders: orders.length, joined: 'Now', blocked: false, isYou: true }, ...users].map(u => (
                    <tr key={u.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">{u.name?.[0]?.toUpperCase()}</div>
                          <span className="font-medium">{u.name} {u.isYou && <span className="text-xs text-primary">(You)</span>}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-500">{u.email}</td>
                      <td className="px-4 py-3">{u.orders}</td>
                      <td className="px-4 py-3 text-gray-500">{u.joined}</td>
                      <td className="px-4 py-3">
                        <span className={`badge ${u.blocked ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>{u.blocked ? 'Blocked' : 'Active'}</span>
                      </td>
                      <td className="px-4 py-3">
                        {!u.isYou && (
                          <button onClick={() => toggleBlock(u.id)} className={`text-xs px-3 py-1 rounded-lg font-medium transition-colors ${u.blocked ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-red-100 text-red-700 hover:bg-red-200'}`}>
                            {u.blocked ? 'Unblock' : 'Block'}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="card w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg">Add New Product</h3>
              <button onClick={() => setShowAddModal(false)}><X size={20} /></button>
            </div>
            <form onSubmit={e => { e.preventDefault(); setShowAddModal(false); alert('Product added! (Demo mode)'); }} className="space-y-3">
              <div><label className="text-sm font-medium mb-1 block">Product Name</label><input className="input" required /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-sm font-medium mb-1 block">Price (₹)</label><input className="input" type="number" required /></div>
                <div><label className="text-sm font-medium mb-1 block">Category</label>
                  <select className="input"><option>men</option><option>women</option><option>kids</option></select>
                </div>
              </div>
              <div><label className="text-sm font-medium mb-1 block">Description</label><textarea className="input resize-none" rows={3} required /></div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowAddModal(false)} className="btn-outline flex-1">Cancel</button>
                <button type="submit" className="btn-primary flex-1">Add Product</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
