'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ShieldCheck, Truck, Store } from 'lucide-react';
import { useDataStore } from '@/lib/store';
import ProductCard from '@/components/ProductCard';
import { CATEGORIES } from '@/lib/mock-data';

export default function Home() {
  const products = useDataStore(state => state.products);
  const trendingProducts = products.slice(0, 4);

  return (
    <div className="flex flex-col w-full">
      {/* Category Pills Bar */}
      <div className="w-full border-b border-border-gray/30 bg-white sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto py-4 gap-8 no-scrollbar items-center">
            {CATEGORIES.map(category => (
              <Link 
                key={category} 
                href={`/search?category=${category}`}
                className="whitespace-nowrap text-sm font-medium text-text-secondary hover:text-text-primary transition-colors flex flex-col items-center gap-2 group"
              >
                <span>{category}</span>
                <div className="h-0.5 w-0 bg-text-primary transition-all duration-300 group-hover:w-full rounded-full"></div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative bg-surface-light py-20 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-text-primary mb-6 leading-[1.1]">
              Discover unique products from independent sellers.
            </h1>
            <p className="text-lg lg:text-xl text-text-secondary mb-10 max-w-xl">
              MarketNova brings together the best creators, makers, and brands in one seamless marketplace experience.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                href="/search" 
                className="bg-rausch hover:bg-rausch-deep text-white px-8 py-4 rounded-lg font-medium text-lg transition-colors shadow-hover"
              >
                Start Shopping
              </Link>
              <Link 
                href="/sell" 
                className="bg-white hover:bg-surface-light text-text-primary px-8 py-4 rounded-lg font-medium text-lg transition-colors shadow-card border border-border-gray/20"
              >
                Become a Seller
              </Link>
            </div>
          </div>
        </div>
        {/* Abstract Hero Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-rausch/20 to-luxe/20 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[500px] rounded-[32px] overflow-hidden shadow-2xl rotate-3">
             <Image src="https://picsum.photos/seed/hero/800/1000" alt="Hero" fill className="object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-3xl font-bold tracking-tight">Trending Now</h2>
          <Link href="/search" className="text-text-primary font-medium hover:underline flex items-center gap-1">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-surface-light py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 shadow-card">
                <Truck className="w-8 h-8 text-rausch" />
              </div>
              <h3 className="text-xl font-bold mb-3">Fast & Reliable Shipping</h3>
              <p className="text-text-secondary">Get your items delivered quickly with our network of verified sellers and shipping partners.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 shadow-card">
                <ShieldCheck className="w-8 h-8 text-rausch" />
              </div>
              <h3 className="text-xl font-bold mb-3">Secure Checkout</h3>
              <p className="text-text-secondary">Your payments are safe with our bank-level encryption and buyer protection guarantee.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 shadow-card">
                <Store className="w-8 h-8 text-rausch" />
              </div>
              <h3 className="text-xl font-bold mb-3">Verified Sellers</h3>
              <p className="text-text-secondary">Shop with confidence knowing every vendor on our platform is vetted for quality.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vendor CTA */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-[#222222] rounded-[32px] overflow-hidden relative">
          <div className="absolute inset-0 opacity-20">
            <Image src="https://picsum.photos/seed/vendorbg/1200/600" alt="Background" fill className="object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="relative z-10 px-8 py-16 md:py-24 md:px-16 flex flex-col items-start max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to grow your business?</h2>
            <p className="text-lg text-white/80 mb-10">
              Join thousands of sellers who are reaching millions of customers on MarketNova. Set up your store in minutes.
            </p>
            <Link 
              href="/sell" 
              className="bg-white text-[#222222] hover:bg-surface-light px-8 py-4 rounded-lg font-medium text-lg transition-colors"
            >
              Start Selling Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
