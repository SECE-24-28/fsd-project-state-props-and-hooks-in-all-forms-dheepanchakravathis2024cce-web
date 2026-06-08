import { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { SlidersHorizontal, ChevronDown, X } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';

export default function Category() {
  const { id } = useParams();
  const cat = categories.find(c => c.id === id);
  const [selectedSub, setSelectedSub] = useState('All');
  const [sort, setSort] = useState('default');
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = products.filter(p => p.category === id);
    if (selectedSub !== 'All') list = list.filter(p => p.subcategory === selectedSub);
    list = list.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    switch (sort) {
      case 'low': return [...list].sort((a, b) => a.price - b.price);
      case 'high': return [...list].sort((a, b) => b.price - a.price);
      case 'rating': return [...list].sort((a, b) => b.rating - a.rating);
      case 'newest': return [...list].reverse();
      default: return list;
    }
  }, [id, selectedSub, sort, priceRange]);

  if (!cat) return <div className="text-center py-20">Category not found.</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="relative rounded-2xl overflow-hidden mb-8 h-40">
        <img src={cat.image} alt={cat.label} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center px-8">
          <div className="text-white">
            <h1 className="text-3xl font-bold">{cat.label}'s Clothing</h1>
            <p className="text-gray-300 text-sm">{filtered.length} products found</p>
          </div>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Sidebar Filters */}
        <aside className={`${filtersOpen ? 'block' : 'hidden'} md:block w-56 shrink-0`}>
          <div className="card p-4 sticky top-20">
            <h3 className="font-semibold mb-3 flex items-center gap-2"><SlidersHorizontal size={16} />Filters</h3>

            <div className="mb-4">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Category</p>
              {['All', ...cat.subcategories].map(sub => (
                <button key={sub} onClick={() => setSelectedSub(sub)}
                  className={`block w-full text-left text-sm py-1.5 px-2 rounded-lg mb-0.5 ${selectedSub === sub ? 'bg-primary/10 text-primary font-medium' : 'hover:bg-gray-50 dark:hover:bg-gray-800'}`}>
                  {sub}
                </button>
              ))}
            </div>

            <div className="mb-4">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Price Range</p>
              <div className="flex items-center gap-2 text-sm mb-2">
                <span>₹{priceRange[0]}</span><span className="text-gray-400">–</span><span>₹{priceRange[1]}</span>
              </div>
              <input type="range" min="0" max="10000" step="100" value={priceRange[1]}
                onChange={e => setPriceRange([priceRange[0], +e.target.value])}
                className="w-full accent-primary" />
            </div>

            <button onClick={() => { setSelectedSub('All'); setPriceRange([0, 10000]); }} className="text-xs text-red-500 flex items-center gap-1 hover:underline"><X size={12} />Clear Filters</button>
          </div>
        </aside>

        {/* Products */}
        <div className="flex-1">
          {/* Sort bar */}
          <div className="flex items-center justify-between mb-4">
            <button onClick={() => setFiltersOpen(!filtersOpen)} className="md:hidden flex items-center gap-2 text-sm border border-gray-200 dark:border-gray-700 px-3 py-2 rounded-lg">
              <SlidersHorizontal size={15} />Filters
            </button>
            <p className="text-sm text-gray-500 hidden md:block">{filtered.length} results</p>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-gray-500">Sort:</span>
              <div className="relative">
                <select value={sort} onChange={e => setSort(e.target.value)} className="input py-1.5 pr-8 text-sm appearance-none cursor-pointer">
                  <option value="default">Default</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="newest">Newest</option>
                </select>
                <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <p className="text-lg">No products found</p>
              <button onClick={() => setSelectedSub('All')} className="text-primary mt-2 hover:underline">Clear filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
