'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, Star } from 'lucide-react';
import { Product } from '@/lib/mock-data';
import { useWishlistStore, useDataStore } from '@/lib/store';
import { useState, useEffect } from 'react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { items: wishlistItems, toggleItem } = useWishlistStore();
  const vendors = useDataStore(state => state.vendors);
  const vendor = vendors.find(v => v.id === product.vendorId);
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const isWishlisted = isMounted ? wishlistItems.includes(product.id) : false;

  return (
    <div className="group flex flex-col gap-3">
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-surface-light">
        <Link href={`/product/${product.id}`} className="block w-full h-full">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            referrerPolicy="no-referrer"
          />
        </Link>
        <button 
          onClick={(e) => {
            e.preventDefault();
            toggleItem(product.id);
          }}
          className="absolute top-3 right-3 p-2 rounded-full hover:scale-110 transition-transform z-10"
          aria-label="Add to wishlist"
        >
          <Heart 
            className={`h-6 w-6 stroke-[1.5px] ${isWishlisted ? 'fill-rausch stroke-rausch' : 'fill-black/20 stroke-white'}`} 
          />
        </button>
      </div>

      {/* Details */}
      <div className="flex flex-col gap-1 px-1">
        <div className="flex justify-between items-start">
          <Link href={`/product/${product.id}`} className="block">
            <h3 className="font-semibold text-[15px] leading-tight text-text-primary line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <div className="flex items-center gap-1 text-[14px] text-text-primary ml-2 shrink-0">
            <Star className="h-3.5 w-3.5 fill-text-primary" />
            <span>{product.rating.toFixed(1)}</span>
          </div>
        </div>
        
        <p className="text-[14px] text-text-secondary line-clamp-1">
          Sold by <Link href={`/vendor/${vendor?.id}`} className="hover:underline">{vendor?.storeName || 'Unknown Vendor'}</Link>
        </p>
        
        <div className="mt-1 flex items-center gap-1">
          <span className="font-semibold text-[15px] text-text-primary">${product.price.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
