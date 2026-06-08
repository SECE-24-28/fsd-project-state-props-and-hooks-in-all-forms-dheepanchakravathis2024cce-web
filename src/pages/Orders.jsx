import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ChevronDown, ChevronUp, XCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

const statusColors = {
  Confirmed: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
  Processing: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300',
  Shipped: 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300',
  Delivered: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
  Cancelled: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
};

const trackingSteps = ['Confirmed', 'Processing', 'Shipped', 'Delivered'];

export default function Orders() {
  const { orders, user } = useApp();
  const [expanded, setExpanded] = useState(null);

  if (!user) return (
    <div className="text-center py-20">
      <p className="text-gray-400 mb-4">Please login to view your orders</p>
      <Link to="/login" className="btn-primary inline-block">Login</Link>
    </div>
  );

  if (orders.length === 0) return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <Package size={64} className="text-gray-200 dark:text-gray-700 mx-auto mb-4" />
      <h2 className="text-xl font-bold mb-2">No orders yet</h2>
      <p className="text-gray-400 mb-6">Your order history will appear here</p>
      <Link to="/" className="btn-primary inline-block">Start Shopping</Link>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">My Orders ({orders.length})</h1>
      <div className="space-y-4">
        {orders.map((order) => {
          const isExpanded = expanded === order.id;
          const stepIdx = trackingSteps.indexOf(order.status);
          return (
            <div key={order.id} className="card overflow-hidden">
              <div className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0"><Package size={22} className="text-primary" /></div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold">{order.id}</p>
                    <span className={`badge ${statusColors[order.status]}`}>{order.status}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">Placed: {order.date} · Est. delivery: {order.estimatedDelivery} · ₹{order.total.toLocaleString()}</p>
                </div>
                <button onClick={() => setExpanded(isExpanded ? null : order.id)} className="text-gray-400 hover:text-primary p-1">
                  {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
              </div>

              {isExpanded && (
                <div className="border-t dark:border-gray-800 p-4">
                  {/* Tracking */}
                  {order.status !== 'Cancelled' && (
                    <div className="mb-4">
                      <p className="text-sm font-semibold mb-3">Order Tracking</p>
                      <div className="flex items-center gap-2">
                        {trackingSteps.map((step, i) => (
                          <div key={step} className="flex items-center gap-2 flex-1">
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${i <= stepIdx ? 'bg-primary text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-400'}`}>
                              {i < stepIdx ? '✓' : i + 1}
                            </div>
                            <div className="min-w-0">
                              <p className={`text-xs font-medium truncate ${i <= stepIdx ? 'text-primary' : 'text-gray-400'}`}>{step}</p>
                            </div>
                            {i < 3 && <div className={`flex-1 h-0.5 ${i < stepIdx ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'}`} />}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Items */}
                  <div className="space-y-2 mb-4">
                    {order.items.map((item, i) => (
                      <div key={i} className="flex gap-3 text-sm items-center">
                        <img src={item.image} className="w-12 h-12 rounded object-cover" alt={item.name} />
                        <div className="flex-1"><p className="font-medium text-xs">{item.name}</p><p className="text-gray-400 text-xs">{item.size} · {item.color} · ×{item.qty}</p></div>
                        <span className="font-medium">₹{(item.price * item.qty).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>

                  {order.status === 'Confirmed' && (
                    <button className="flex items-center gap-1.5 text-red-500 text-sm hover:underline">
                      <XCircle size={15} />Cancel Order
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
