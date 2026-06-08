import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, ShoppingCart, Zap, Star, Truck, RotateCcw, Shield, Minus, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import StarRating from '../components/StarRating';
import { products } from '../data/products';

const mockReviews = [
  { id: 1, name: "Priya S.", rating: 5, date: "Dec 2024", comment: "Excellent quality! The fabric is super soft and the fit is perfect. Will definitely order more.", avatar: "https://i.pravatar.cc/40?img=5" },
  { id: 2, name: "Rahul K.", rating: 4, date: "Nov 2024", comment: "Great product, fast delivery. Slightly different shade than shown but still looks great.", avatar: "https://i.pravatar.cc/40?img=6" },
  { id: 3, name: "Sneha M.", rating: 5, date: "Nov 2024", comment: "Absolutely love it! The quality exceeded my expectations for this price.", avatar: "https://i.pravatar.cc/40?img=7" },
];

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === parseInt(id));
  const { wishlist, dispatch } = useApp();
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product?.colors[0]);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const inWishlist = wishlist.find(i => i.id === product?.id);

  if (!product) return <div className="text-center py-20">Product not found.</div>;

  const imgs = [product.image, product.image + '&sig=1', product.image + '&sig=2'];
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const addToCart = () => dispatch({ type: 'ADD_TO_CART', item: { ...product, size: selectedSize, color: selectedColor, qty } });
  const buyNow = () => { addToCart(); navigate('/checkout'); };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* Images */}
        <div className="flex gap-3">
          <div className="flex flex-col gap-2">
            {imgs.map((img, i) => (
              <button key={i} onClick={() => setActiveImg(i)} className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${activeImg === i ? 'border-primary' : 'border-transparent'}`}>
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
          <div className="flex-1 rounded-xl overflow-hidden bg-gray-50 dark:bg-gray-800">
            <img src={imgs[activeImg]} alt={product.name} className="w-full h-[420px] object-cover" />
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">{product.category}</span>
            <span className="badge bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">{product.subcategory}</span>
            {product.badge && <span className="badge bg-primary text-white">{product.badge}</span>}
          </div>

          <h1 className="text-2xl font-bold mt-2 mb-2">{product.name}</h1>

          <div className="flex items-center gap-3 mb-3">
            <StarRating rating={product.rating} />
            <span className="text-sm font-medium">{product.rating}</span>
            <span className="text-sm text-gray-400">({product.reviews} reviews)</span>
          </div>

          <div className="flex items-baseline gap-3 mb-4">
            <span className="text-3xl font-bold text-primary">₹{product.price.toLocaleString()}</span>
            <span className="text-lg text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
            <span className="badge bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-400">{discount}% OFF</span>
          </div>

          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-5">{product.description}</p>

          {/* Size */}
          <div className="mb-4">
            <p className="font-semibold text-sm mb-2">Size: <span className="text-primary">{selectedSize}</span></p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map(s => (
                <button key={s} onClick={() => setSelectedSize(s)} className={`px-3 py-1.5 text-sm rounded-lg border-2 transition-colors ${selectedSize === s ? 'border-primary bg-primary/10 text-primary font-medium' : 'border-gray-200 dark:border-gray-700 hover:border-primary'}`}>{s}</button>
              ))}
            </div>
          </div>

          {/* Color */}
          <div className="mb-5">
            <p className="font-semibold text-sm mb-2">Color: <span className="text-primary">{selectedColor}</span></p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map(c => (
                <button key={c} onClick={() => setSelectedColor(c)} className={`px-3 py-1.5 text-sm rounded-lg border-2 transition-colors ${selectedColor === c ? 'border-primary bg-primary/10 text-primary font-medium' : 'border-gray-200 dark:border-gray-700 hover:border-primary'}`}>{c}</button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-5">
            <p className="font-semibold text-sm">Quantity:</p>
            <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-lg">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-3 py-2 hover:bg-gray-50 dark:hover:bg-gray-800"><Minus size={14} /></button>
              <span className="px-4 font-medium">{qty}</span>
              <button onClick={() => setQty(q => q + 1)} className="px-3 py-2 hover:bg-gray-50 dark:hover:bg-gray-800"><Plus size={14} /></button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 mb-5">
            <button onClick={addToCart} className="btn-outline flex-1 flex items-center justify-center gap-2"><ShoppingCart size={18} />Add to Cart</button>
            <button onClick={buyNow} className="btn-primary flex-1 flex items-center justify-center gap-2"><Zap size={18} />Buy Now</button>
            <button onClick={() => dispatch({ type: 'TOGGLE_WISHLIST', item: product })} className={`p-2.5 rounded-lg border-2 transition-colors ${inWishlist ? 'border-primary bg-primary/10 text-primary' : 'border-gray-200 dark:border-gray-700 hover:border-primary'}`}>
              <Heart size={20} fill={inWishlist ? 'currentColor' : 'none'} />
            </button>
          </div>

          {/* Info Tags */}
          <div className="grid grid-cols-3 gap-3 text-xs text-center">
            {[{ icon: Truck, label: "Free Delivery", sub: "On ₹999+" }, { icon: RotateCcw, label: "Easy Returns", sub: "15 days" }, { icon: Shield, label: "Authentic", sub: "100% genuine" }].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-2">
                <Icon size={16} className="text-primary mx-auto mb-1" />
                <p className="font-medium">{label}</p>
                <p className="text-gray-400">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="mb-12">
        <h2 className="text-xl font-bold mb-5">Customer Reviews</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {mockReviews.map(r => (
            <div key={r.id} className="card p-4">
              <div className="flex items-center gap-3 mb-2">
                <img src={r.avatar} className="w-9 h-9 rounded-full" alt={r.name} />
                <div><p className="font-semibold text-sm">{r.name}</p><p className="text-xs text-gray-400">{r.date}</p></div>
                <div className="ml-auto"><StarRating rating={r.rating} size={12} /></div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">"{r.comment}"</p>
            </div>
          ))}
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div>
          <h2 className="text-xl font-bold mb-5">Related Products</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}
