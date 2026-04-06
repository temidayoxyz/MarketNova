'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useDataStore } from '@/lib/store';
import ProductCard from '@/components/ProductCard';
import { CATEGORIES } from '@/lib/mock-data';
import { Filter, ChevronDown } from 'lucide-react';

function SearchContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');
  const queryParam = searchParams.get('q');
  
  const products = useDataStore(state => state.products);
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [activeCategory, setActiveCategory] = useState(categoryParam || 'All');
  const [sortBy, setSortBy] = useState('featured');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    let result = [...products];
    
    if (activeCategory !== 'All') {
      result = result.filter(p => p.category === activeCategory);
    }

    if (queryParam) {
      const q = queryParam.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    setFilteredProducts(result);
  }, [activeCategory, sortBy, products, queryParam]);

  if (!isMounted) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {queryParam ? `Search results for "${queryParam}"` : (activeCategory === 'All' ? 'All Products' : activeCategory)}
          </h1>
          <p className="text-text-secondary mt-1">{filteredProducts.length} results</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none bg-white border border-border-gray/50 rounded-lg pl-4 pr-10 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-text-primary shadow-sm"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary pointer-events-none" />
          </div>
          <button className="flex items-center gap-2 bg-white border border-border-gray/50 rounded-lg px-4 py-2 text-sm font-medium hover:bg-surface-light transition-colors shadow-sm">
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <div className="w-full md:w-64 shrink-0 space-y-8 hidden md:block">
          <div>
            <h3 className="font-bold mb-4">Categories</h3>
            <ul className="space-y-2">
              {CATEGORIES.map(category => (
                <li key={category}>
                  <button 
                    onClick={() => setActiveCategory(category)}
                    className={`text-sm ${activeCategory === category ? 'font-bold text-text-primary' : 'text-text-secondary hover:text-text-primary'}`}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold mb-4">Price Range</h3>
            <div className="flex items-center gap-2">
              <input type="number" placeholder="Min" className="w-full border border-border-gray/50 rounded-lg px-3 py-2 text-sm" />
              <span>-</span>
              <input type="number" placeholder="Max" className="w-full border border-border-gray/50 rounded-lg px-3 py-2 text-sm" />
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <h3 className="text-xl font-bold mb-2">No products found</h3>
              <p className="text-text-secondary">Try adjusting your filters or search query.</p>
              <button 
                onClick={() => { setActiveCategory('All'); setSortBy('featured'); }}
                className="mt-4 text-rausch font-medium hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading marketplace...</div>}>
      <SearchContent />
    </Suspense>
  );
}
