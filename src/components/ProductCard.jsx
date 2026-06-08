import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ProductCard({ product }) {
  const { wishlist, dispatch } = useApp();
  const inWishlist = wishlist.find(i => i.id === product.id);
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const addToCart = (e) => {
    e.preventDefault();
    dispatch({ type: 'ADD_TO_CART', item: { ...product, size: product.sizes[0], color: product.colors[0] } });
  };

  const toggleWishlist = (e) => {
    e.preventDefault();
    dispatch({ type: 'TOGGLE_WISHLIST', item: product });
  };

  return (
    <Link to={`/product/${product.id}`} className="card group block overflow-hidden">
      <div className="relative overflow-hidden">
        <img src={product.image} alt={product.name} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" />
        {product.badge && (
          <span className="absolute top-2 left-2 badge bg-primary text-white">{product.badge}</span>
        )}
        {discount > 0 && (
          <span className="absolute top-2 right-10 badge bg-green-500 text-white">{discount}% off</span>
        )}
        <button onClick={toggleWishlist} className={`absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center shadow transition-colors ${inWishlist ? 'bg-primary text-white' : 'bg-white text-gray-600 hover:bg-primary hover:text-white'}`}>
          <Heart size={15} fill={inWishlist ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="p-3">
        <p className="text-xs text-gray-400 mb-0.5">{product.subcategory}</p>
        <h3 className="font-medium text-sm truncate mb-1">{product.name}</h3>
        <div className="flex items-center gap-1 mb-2">
          <Star size={12} className="text-yellow-400 fill-yellow-400" />
          <span className="text-xs font-medium">{product.rating}</span>
          <span className="text-xs text-gray-400">({product.reviews})</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-primary">₹{product.price.toLocaleString()}</span>
            <span className="text-xs text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
          </div>
          <button onClick={addToCart} className="flex items-center gap-1 bg-primary/10 hover:bg-primary text-primary hover:text-white text-xs font-medium px-2.5 py-1.5 rounded-lg transition-colors">
            <ShoppingCart size={13} />Add
          </button>
        </div>
      </div>
    </Link>
  );
}
