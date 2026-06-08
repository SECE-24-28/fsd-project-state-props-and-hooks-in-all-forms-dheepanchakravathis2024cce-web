import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, Tag, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';

const COUPONS = { FIRST30: 30, SAVE20: 20, FLAT10: 10 };

export default function Cart() {
  const { cart, cartTotal, dispatch } = useApp();
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState('');
  const navigate = useNavigate();

  const shipping = cartTotal > 999 ? 0 : 79;
  const tax = Math.round(cartTotal * 0.05);
  const discountAmt = Math.round(cartTotal * (discount / 100));
  const total = cartTotal + shipping + tax - discountAmt;

  const applyCoupon = () => {
    const pct = COUPONS[coupon.toUpperCase()];
    if (pct) { setDiscount(pct); setCouponMsg(`✅ ${pct}% discount applied!`); }
    else { setDiscount(0); setCouponMsg('❌ Invalid coupon code.'); }
  };

  if (cart.length === 0) return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <ShoppingBag size={64} className="text-gray-200 dark:text-gray-700 mx-auto mb-4" />
      <h2 className="text-xl font-bold mb-2">Your cart is empty</h2>
      <p className="text-gray-400 mb-6">Start shopping to add items to your cart</p>
      <Link to="/" className="btn-primary inline-block">Continue Shopping</Link>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Shopping Cart ({cart.length} items)</h1>
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Items */}
        <div className="lg:col-span-2 space-y-3">
          {cart.map((item, i) => (
            <div key={i} className="card p-4 flex gap-4">
              <img src={item.image} alt={item.name} className="w-20 h-24 object-cover rounded-lg shrink-0" />
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold truncate">{item.name}</h3>
                <p className="text-xs text-gray-400 mt-0.5">Size: {item.size} | Color: {item.color}</p>
                <p className="font-bold text-primary mt-1">₹{item.price.toLocaleString()}</p>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-lg">
                    <button onClick={() => item.qty > 1 ? dispatch({ type: 'UPDATE_QTY', index: i, qty: item.qty - 1 }) : dispatch({ type: 'REMOVE_FROM_CART', index: i })} className="px-2.5 py-1.5 hover:bg-gray-50 dark:hover:bg-gray-800">
                      <Minus size={12} />
                    </button>
                    <span className="px-3 text-sm font-medium">{item.qty}</span>
                    <button onClick={() => dispatch({ type: 'UPDATE_QTY', index: i, qty: item.qty + 1 })} className="px-2.5 py-1.5 hover:bg-gray-50 dark:hover:bg-gray-800">
                      <Plus size={12} />
                    </button>
                  </div>
                  <button onClick={() => dispatch({ type: 'REMOVE_FROM_CART', index: i })} className="text-red-400 hover:text-red-600 p-1.5 rounded hover:bg-red-50 dark:hover:bg-red-900/20">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold">₹{(item.price * item.qty).toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="space-y-4">
          {/* Coupon */}
          <div className="card p-4">
            <p className="font-semibold flex items-center gap-2 mb-3"><Tag size={16} className="text-primary" />Apply Coupon</p>
            <div className="flex gap-2">
              <input value={coupon} onChange={e => setCoupon(e.target.value)} placeholder="Enter code" className="input flex-1 text-sm py-2" />
              <button onClick={applyCoupon} className="btn-primary text-sm py-2 px-4">Apply</button>
            </div>
            {couponMsg && <p className={`text-xs mt-2 ${discount > 0 ? 'text-green-600' : 'text-red-500'}`}>{couponMsg}</p>}
            <p className="text-xs text-gray-400 mt-1">Try: FIRST30, SAVE20, FLAT10</p>
          </div>

          {/* Order Summary */}
          <div className="card p-4">
            <p className="font-semibold mb-4">Order Summary</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>₹{cartTotal.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Tax (5%)</span><span>₹{tax}</span></div>
              {discount > 0 && <div className="flex justify-between text-green-600"><span>Discount ({discount}%)</span><span>-₹{discountAmt.toLocaleString()}</span></div>}
              <div className="border-t dark:border-gray-700 pt-2 flex justify-between font-bold text-base">
                <span>Total</span><span className="text-primary">₹{total.toLocaleString()}</span>
              </div>
            </div>
            <button onClick={() => navigate('/checkout')} className="btn-primary w-full mt-4">Proceed to Checkout</button>
            <Link to="/" className="block text-center text-sm text-primary mt-3 hover:underline">Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
