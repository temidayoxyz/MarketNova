'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useWishlistStore, useDataStore } from '@/lib/store';
import ProductCard from '@/components/ProductCard';
import { Heart } from 'lucide-react';

export default function WishlistPage() {
  const { items } = useWishlistStore();
  const { products } = useDataStore();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  const wishlistedProducts = products.filter(p => items.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Your Wishlist</h1>

      {wishlistedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-surface-light rounded-2xl">
          <Heart className="w-16 h-16 text-text-secondary mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">Your wishlist is empty</h3>
          <p className="text-text-secondary mb-8">Save items you love to your wishlist to buy them later.</p>
          <Link href="/search" className="bg-[#222222] text-white px-8 py-4 rounded-lg font-medium hover:bg-black transition-colors">
            Discover Products
          </Link>
        </div>
      )}
    </div>
  );
}
