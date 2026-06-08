import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Wishlist() {
  const { wishlist, dispatch } = useApp();

  const moveToCart = (item) => {
    dispatch({ type: 'ADD_TO_CART', item: { ...item, size: item.sizes[0], color: item.colors[0] } });
    dispatch({ type: 'REMOVE_FROM_WISHLIST', id: item.id });
  };

  if (wishlist.length === 0) return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <Heart size={64} className="text-gray-200 dark:text-gray-700 mx-auto mb-4" />
      <h2 className="text-xl font-bold mb-2">Your wishlist is empty</h2>
      <p className="text-gray-400 mb-6">Save items you love for later</p>
      <Link to="/" className="btn-primary inline-block">Start Shopping</Link>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">My Wishlist ({wishlist.length} items)</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {wishlist.map(item => {
          const discount = Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100);
          return (
            <div key={item.id} className="card overflow-hidden group">
              <div className="relative">
                <Link to={`/product/${item.id}`}>
                  <img src={item.image} alt={item.name} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                </Link>
                <span className="absolute top-2 left-2 badge bg-green-500 text-white">{discount}% off</span>
                <button onClick={() => dispatch({ type: 'REMOVE_FROM_WISHLIST', id: item.id })} className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow text-red-400 hover:bg-red-500 hover:text-white transition-colors">
                  <Trash2 size={14} />
                </button>
              </div>
              <div className="p-3">
                <Link to={`/product/${item.id}`}><h3 className="font-medium text-sm truncate hover:text-primary">{item.name}</h3></Link>
                <div className="flex items-center gap-1.5 mt-1 mb-3">
                  <span className="font-bold text-primary">₹{item.price.toLocaleString()}</span>
                  <span className="text-xs text-gray-400 line-through">₹{item.originalPrice.toLocaleString()}</span>
                </div>
                <button onClick={() => moveToCart(item)} className="w-full flex items-center justify-center gap-2 bg-primary/10 hover:bg-primary text-primary hover:text-white text-sm font-medium py-2 rounded-lg transition-colors">
                  <ShoppingCart size={15} />Move to Cart
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
