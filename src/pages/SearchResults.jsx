import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function SearchResults() {
  const [params] = useSearchParams();
  const q = params.get('q') || '';
  const results = products.filter(p => p.name.toLowerCase().includes(q.toLowerCase()) || p.subcategory.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center gap-2 mb-6">
        <Search size={20} className="text-gray-400" />
        <h1 className="text-xl font-bold">Search results for "<span className="text-primary">{q}</span>"</h1>
        <span className="text-gray-400 text-sm">({results.length} results)</span>
      </div>
      {results.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <Search size={48} className="mx-auto mb-3 opacity-30" />
          <p className="text-lg">No products found for "{q}"</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {results.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
