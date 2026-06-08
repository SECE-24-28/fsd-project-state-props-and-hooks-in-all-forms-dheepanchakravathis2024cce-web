import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Smartphone, Landmark, Package, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

const deliveryOptions = [
  { id: 'standard', label: 'Standard Delivery', desc: '3-5 business days', price: 0 },
  { id: 'express', label: 'Express Delivery', desc: '1-2 business days', price: 99 },
  { id: 'same', label: 'Same Day Delivery', desc: 'Order before 12pm', price: 199 },
];

const paymentMethods = [
  { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
  { id: 'upi', label: 'UPI', icon: Smartphone },
  { id: 'netbanking', label: 'Net Banking', icon: Landmark },
  { id: 'cod', label: 'Cash on Delivery', icon: Package },
];

export default function Checkout() {
  const { cart, cartTotal, dispatch, user } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [delivery, setDelivery] = useState('standard');
  const [payment, setPayment] = useState('card');
  const [placed, setPlaced] = useState(false);
  const [address, setAddress] = useState({ name: user?.name || '', phone: '', street: '', city: '', state: '', pincode: '' });

  const deliveryFee = deliveryOptions.find(d => d.id === delivery)?.price || 0;
  const tax = Math.round(cartTotal * 0.05);
  const total = cartTotal + deliveryFee + tax;

  const set = (f) => (e) => setAddress({ ...address, [f]: e.target.value });

  const placeOrder = () => {
    const order = {
      id: 'ORD' + Date.now(),
      items: cart,
      total,
      address,
      payment,
      delivery,
      status: 'Confirmed',
      date: new Date().toLocaleDateString('en-IN'),
      estimatedDelivery: new Date(Date.now() + 5 * 864e5).toLocaleDateString('en-IN'),
    };
    dispatch({ type: 'ADD_ORDER', order });
    setPlaced(true);
  };

  if (placed) return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <CheckCircle size={72} className="text-green-500 mx-auto mb-4" />
      <h1 className="text-2xl font-bold mb-2">Order Placed Successfully!</h1>
      <p className="text-gray-500 mb-6">Thank you for your purchase. You'll receive a confirmation email shortly.</p>
      <button onClick={() => navigate('/orders')} className="btn-primary mr-3">View Orders</button>
      <button onClick={() => navigate('/')} className="btn-outline">Continue Shopping</button>
    </div>
  );

  if (cart.length === 0) { navigate('/cart'); return null; }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>

      {/* Steps */}
      <div className="flex items-center mb-8 gap-2">
        {['Address', 'Delivery', 'Payment'].map((s, i) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step > i + 1 ? 'bg-green-500 text-white' : step === i + 1 ? 'bg-primary text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-500'}`}>{step > i + 1 ? '✓' : i + 1}</div>
            <span className={`text-sm font-medium ${step === i + 1 ? 'text-primary' : 'text-gray-400'}`}>{s}</span>
            {i < 2 && <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {/* Step 1: Address */}
          {step === 1 && (
            <div className="card p-5">
              <h2 className="font-semibold mb-4">Shipping Address</h2>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-sm font-medium mb-1 block">Full Name</label><input className="input" value={address.name} onChange={set('name')} required /></div>
                <div><label className="text-sm font-medium mb-1 block">Phone Number</label><input className="input" value={address.phone} onChange={set('phone')} required /></div>
                <div className="col-span-2"><label className="text-sm font-medium mb-1 block">Street Address</label><input className="input" value={address.street} onChange={set('street')} required /></div>
                <div><label className="text-sm font-medium mb-1 block">City</label><input className="input" value={address.city} onChange={set('city')} required /></div>
                <div><label className="text-sm font-medium mb-1 block">State</label><input className="input" value={address.state} onChange={set('state')} required /></div>
                <div><label className="text-sm font-medium mb-1 block">PIN Code</label><input className="input" value={address.pincode} onChange={set('pincode')} required /></div>
              </div>
              <button onClick={() => setStep(2)} className="btn-primary mt-5">Continue to Delivery</button>
            </div>
          )}

          {/* Step 2: Delivery */}
          {step === 2 && (
            <div className="card p-5">
              <h2 className="font-semibold mb-4">Delivery Options</h2>
              <div className="space-y-3">
                {deliveryOptions.map(opt => (
                  <label key={opt.id} className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-colors ${delivery === opt.id ? 'border-primary bg-primary/5' : 'border-gray-200 dark:border-gray-700'}`}>
                    <input type="radio" name="delivery" value={opt.id} checked={delivery === opt.id} onChange={() => setDelivery(opt.id)} className="accent-primary" />
                    <div className="flex-1">
                      <p className="font-medium">{opt.label}</p>
                      <p className="text-xs text-gray-400">{opt.desc}</p>
                    </div>
                    <span className={`font-semibold text-sm ${opt.price === 0 ? 'text-green-600' : ''}`}>{opt.price === 0 ? 'FREE' : `₹${opt.price}`}</span>
                  </label>
                ))}
              </div>
              <div className="flex gap-3 mt-5">
                <button onClick={() => setStep(1)} className="btn-outline">Back</button>
                <button onClick={() => setStep(3)} className="btn-primary">Continue to Payment</button>
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 3 && (
            <div className="card p-5">
              <h2 className="font-semibold mb-4">Payment Method</h2>
              <div className="space-y-3 mb-5">
                {paymentMethods.map(({ id, label, icon: Icon }) => (
                  <label key={id} className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-colors ${payment === id ? 'border-primary bg-primary/5' : 'border-gray-200 dark:border-gray-700'}`}>
                    <input type="radio" name="payment" value={id} checked={payment === id} onChange={() => setPayment(id)} className="accent-primary" />
                    <Icon size={20} className="text-primary" />
                    <span className="font-medium">{label}</span>
                  </label>
                ))}
              </div>
              {payment === 'card' && (
                <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl mb-4 space-y-3">
                  <input className="input" placeholder="Card Number" />
                  <div className="grid grid-cols-2 gap-3">
                    <input className="input" placeholder="MM/YY" />
                    <input className="input" placeholder="CVV" />
                  </div>
                </div>
              )}
              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="btn-outline">Back</button>
                <button onClick={placeOrder} className="btn-primary flex-1">Place Order — ₹{total.toLocaleString()}</button>
              </div>
            </div>
          )}
        </div>

        {/* Summary */}
        <div className="card p-4 h-fit">
          <p className="font-semibold mb-3">Order Summary</p>
          <div className="space-y-2 mb-3">
            {cart.map((item, i) => (
              <div key={i} className="flex gap-2 text-sm">
                <img src={item.image} className="w-10 h-10 object-cover rounded" alt={item.name} />
                <div className="flex-1 min-w-0"><p className="truncate font-medium text-xs">{item.name}</p><p className="text-gray-400 text-xs">×{item.qty}</p></div>
                <span className="font-medium text-xs">₹{(item.price * item.qty).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="border-t dark:border-gray-700 pt-3 space-y-1 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>₹{cartTotal.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Delivery</span><span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Tax</span><span>₹{tax}</span></div>
            <div className="flex justify-between font-bold text-base pt-1 border-t dark:border-gray-700"><span>Total</span><span className="text-primary">₹{total.toLocaleString()}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
