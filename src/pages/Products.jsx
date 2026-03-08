import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const brands = ['All', 'Nike', 'Jordan', 'Adidas', 'New Balance', 'Vans', 'Converse'];
const categories = ['All', 'Running', 'Basketball', 'Lifestyle', 'Skateboarding'];
const availabilityOptions = ['All', 'In Stock Only', 'Out of Stock'];

export default function Products() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || '';

  const [brand, setBrand] = useState('All');
  const [category, setCategory] = useState(() =>
    categoryParam && categories.includes(categoryParam) ? categoryParam : 'All'
  );
  const [availability, setAvailability] = useState('All');

  useEffect(() => {
    if (categoryParam && categories.includes(categoryParam)) setCategory(categoryParam);
  }, [categoryParam]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (brand !== 'All' && p.brand !== brand) return false;
      if (category !== 'All' && p.category !== category) return false;
      if (availability === 'In Stock Only' && !p.inStock) return false;
      if (availability === 'Out of Stock' && p.inStock) return false;
      return true;
    });
  }, [brand, category, availability]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-10">
        <h1 className="font-bebas text-4xl sm:text-5xl text-white tracking-wide">ALL SNEAKERS</h1>
        <p className="text-text-muted mt-2">10 styles available</p>
      </header>

      {/* Filters */}
      <div className="flex flex-col gap-6 mb-10 p-4 bg-surface border border-border rounded-lg">
        <div className="flex flex-wrap gap-4 items-center">
          <span className="text-text-muted text-sm font-medium w-full sm:w-auto">Brand:</span>
          {brands.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBrand(b)}
              className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                brand === b ? 'bg-primary text-white' : 'bg-card text-text-muted hover:text-white border border-border'
              }`}
            >
              {b}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-4 items-center">
          <span className="text-text-muted text-sm font-medium w-full sm:w-auto">Category:</span>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                category === c ? 'bg-primary text-white' : 'bg-card text-text-muted hover:text-white border border-border'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-4 items-center">
          <span className="text-text-muted text-sm font-medium w-full sm:w-auto">Availability:</span>
          {availabilityOptions.map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setAvailability(a)}
              className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                availability === a ? 'bg-primary text-white' : 'bg-card text-text-muted hover:text-white border border-border'
              }`}
            >
              {a}
            </button>
          ))}
        </div>
      </div>

      <p className="text-text-muted text-sm mb-6">
        Showing {filtered.length} of {products.length} products
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-text-muted text-center py-12">No products match your filters. Try adjusting them.</p>
      )}
    </div>
  );
}
