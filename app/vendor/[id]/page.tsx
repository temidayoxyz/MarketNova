'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Star, MapPin, Calendar } from 'lucide-react';
import { useDataStore } from '@/lib/store';
import ProductCard from '@/components/ProductCard';

export default function VendorStorefrontPage() {
  const params = useParams();
  const vendorId = params.id as string;
  
  const { vendors, products } = useDataStore();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  const vendor = vendors.find(v => v.id === vendorId);
  const vendorProducts = products.filter(p => p.vendorId === vendorId);

  if (!vendor) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center w-full">
        <h1 className="text-2xl font-bold mb-4">Vendor not found</h1>
        <Link href="/search" className="text-rausch hover:underline">Return to marketplace</Link>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Vendor Header */}
      <div className="bg-surface-light border-b border-border-gray/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            <div className="w-32 h-32 rounded-full overflow-hidden shrink-0 border-4 border-white shadow-card relative">
              <Image src={vendor.logo} alt={vendor.storeName} fill className="object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl font-bold tracking-tight mb-2">{vendor.storeName}</h1>
              <p className="text-lg text-text-secondary mb-4 max-w-2xl">{vendor.description}</p>
              
              <div className="flex flex-wrap justify-center md:justify-start gap-6 text-sm text-text-secondary">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-text-primary text-text-primary" />
                  <span className="font-bold text-text-primary">{vendor.rating.toFixed(1)}</span>
                  <span>Seller Rating</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>Global Shipping</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>Joined {new Date(vendor.joinedAt).getFullYear()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Vendor Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold mb-8">All Products from {vendor.storeName}</h2>
        
        {vendorProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {vendorProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-text-secondary">This vendor hasn't listed any products yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
