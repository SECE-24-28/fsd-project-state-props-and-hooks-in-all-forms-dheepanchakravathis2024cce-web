import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, User, Search, Menu, X, Sun, Moon, ChevronDown, LogOut, Package } from 'lucide-react';
import { useApp } from '../context/AppContext';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: "Men's", path: '/category/men' },
  { label: "Women's", path: '/category/women' },
  { label: 'Kids', path: '/category/kids' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const { cartCount, wishlist, user, darkMode, dispatch } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) { navigate(`/search?q=${search}`); setSearchOpen(false); setSearch(''); }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-gray-900 shadow-sm border-b border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">CS</span>
            </div>
            <span className="font-bold text-xl text-navy dark:text-white">Clothing<span className="text-primary">Store</span></span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map(l => (
              <Link key={l.path} to={l.path} className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors">{l.label}</Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {searchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center gap-2">
                <input autoFocus value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." className="input w-48 text-sm py-1.5" />
                <button type="button" onClick={() => setSearchOpen(false)}><X size={18} /></button>
              </form>
            ) : (
              <button onClick={() => setSearchOpen(true)} className="p-2 hover:text-primary transition-colors"><Search size={20} /></button>
            )}

            <button onClick={() => dispatch({ type: 'TOGGLE_DARK' })} className="p-2 hover:text-primary transition-colors">
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <Link to="/wishlist" className="relative p-2 hover:text-primary transition-colors">
              <Heart size={20} />
              {wishlist.length > 0 && <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-white text-[10px] rounded-full flex items-center justify-center">{wishlist.length}</span>}
            </Link>

            <Link to="/cart" className="relative p-2 hover:text-primary transition-colors">
              <ShoppingCart size={20} />
              {cartCount > 0 && <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-white text-[10px] rounded-full flex items-center justify-center">{cartCount}</span>}
            </Link>

            {user ? (
              <div className="relative">
                <button onClick={() => setProfileOpen(!profileOpen)} className="flex items-center gap-1.5 p-1 hover:text-primary transition-colors">
                  <div className="w-7 h-7 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">{user.name?.[0]?.toUpperCase()}</div>
                  <ChevronDown size={14} />
                </button>
                {profileOpen && (
                  <div className="absolute right-0 top-10 w-48 card shadow-lg py-1 z-50">
                    <Link to="/profile" onClick={() => setProfileOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800"><User size={15} />My Profile</Link>
                    <Link to="/orders" onClick={() => setProfileOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800"><Package size={15} />My Orders</Link>
                    {user.isAdmin && <Link to="/admin" onClick={() => setProfileOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-primary hover:bg-gray-50 dark:hover:bg-gray-800">Admin Dashboard</Link>}
                    <hr className="my-1 dark:border-gray-700" />
                    <button onClick={() => { dispatch({ type: 'LOGOUT' }); setProfileOpen(false); navigate('/'); }} className="flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-gray-50 dark:hover:bg-gray-800 w-full"><LogOut size={15} />Logout</button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="flex items-center gap-1 text-sm font-medium px-3 py-1.5 bg-primary text-white rounded-lg hover:bg-orange-600 transition-colors">
                <User size={15} />Login
              </Link>
            )}

            <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden py-3 border-t border-gray-100 dark:border-gray-800">
            {navLinks.map(l => (
              <Link key={l.path} to={l.path} onClick={() => setMenuOpen(false)} className="block px-2 py-2.5 text-sm font-medium hover:text-primary">{l.label}</Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
