'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Star, Heart, ShoppingBag, Truck, ShieldCheck, ChevronRight } from 'lucide-react';
import { useDataStore, useCartStore, useWishlistStore } from '@/lib/store';
import ProductCard from '@/components/ProductCard';

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params.id as string;
  
  const { products, vendors } = useDataStore();
  const { addItem } = useCartStore();
  const { items: wishlistItems, toggleItem } = useWishlistStore();
  
  const [isMounted, setIsMounted] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const product = products.find(p => p.id === productId);
  const vendor = product ? vendors.find(v => v.id === product.vendorId) : null;
  const relatedProducts = product ? products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4) : [];

  if (!isMounted) return null;

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center w-full">
        <h1 className="text-2xl font-bold mb-4">Product not found</h1>
        <Link href="/search" className="text-rausch hover:underline">Return to marketplace</Link>
      </div>
    );
  }

  const isWishlisted = wishlistItems.includes(product.id);

  const handleAddToCart = () => {
    addItem(product.id, quantity);
    // Could add a toast notification here
    alert('Added to cart!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm text-text-secondary mb-8">
        <Link href="/" className="hover:text-text-primary">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <Link href={`/search?category=${product.category}`} className="hover:text-text-primary">{product.category}</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-text-primary truncate">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Image Gallery */}
        <div className="flex flex-col gap-4">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-surface-light">
            <Image 
              src={product.images[activeImage]} 
              alt={product.name} 
              fill 
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            <button 
              onClick={() => toggleItem(product.id)}
              className="absolute top-4 right-4 p-3 bg-white rounded-full shadow-card hover:scale-105 transition-transform z-10"
            >
              <Heart className={`h-6 w-6 ${isWishlisted ? 'fill-rausch stroke-rausch' : 'stroke-text-primary'}`} />
            </button>
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden shrink-0 ${activeImage === idx ? 'ring-2 ring-text-primary' : 'opacity-70 hover:opacity-100'}`}
                >
                  <Image src={img} alt={`${product.name} ${idx}`} fill className="object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="mb-6">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">{product.name}</h1>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-text-primary" />
                <span className="font-bold">{product.rating.toFixed(1)}</span>
                <span className="text-text-secondary underline cursor-pointer">({product.reviewsCount} reviews)</span>
              </div>
              <span className="text-border-gray">•</span>
              <span className="text-text-secondary">
                Sold by <Link href={`/vendor/${vendor?.id}`} className="font-medium text-text-primary hover:underline">{vendor?.storeName}</Link>
              </span>
            </div>
          </div>

          <div className="mb-8">
            <span className="text-3xl font-bold">${product.price.toFixed(2)}</span>
          </div>

          <div className="mb-8">
            <h3 className="font-bold mb-2">Description</h3>
            <p className="text-text-secondary leading-relaxed">{product.description}</p>
          </div>

          <div className="mb-8">
            <h3 className="font-bold mb-3">Quantity</h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-border-gray/50 rounded-lg">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 text-text-secondary hover:text-text-primary transition-colors"
                >
                  -
                </button>
                <span className="w-8 text-center font-medium">{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(product.inventory, quantity + 1))}
                  className="px-4 py-2 text-text-secondary hover:text-text-primary transition-colors"
                >
                  +
                </button>
              </div>
              <span className="text-sm text-text-secondary">{product.inventory} available</span>
            </div>
          </div>

          <div className="flex flex-col gap-4 mb-8">
            <button 
              onClick={handleAddToCart}
              className="w-full bg-rausch hover:bg-rausch-deep text-white py-4 rounded-xl font-bold text-lg transition-colors shadow-hover flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-5 h-5" />
              Add to Cart
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-8 border-t border-border-gray/30">
            <div className="flex items-start gap-3">
              <Truck className="w-5 h-5 text-text-secondary shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-sm">Free Shipping</h4>
                <p className="text-xs text-text-secondary">On orders over $50</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-text-secondary shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-sm">Buyer Protection</h4>
                <p className="text-xs text-text-secondary">Full refund if not as described</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="pt-16 border-t border-border-gray/30">
          <h2 className="text-2xl font-bold mb-8">You might also like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
