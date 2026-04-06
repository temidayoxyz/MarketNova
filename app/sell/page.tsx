import Link from 'next/link';
import Image from 'next/image';
import { Store, TrendingUp, ShieldCheck, Globe } from 'lucide-react';

export default function SellLandingPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="bg-[#222222] text-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
                Turn your passion into a global business.
              </h1>
              <p className="text-lg lg:text-xl text-white/80 mb-10 max-w-xl">
                Join MarketNova's community of independent sellers. Reach millions of shoppers, get powerful tools, and grow your brand.
              </p>
              <Link 
                href="/login" 
                className="inline-block bg-rausch hover:bg-rausch-deep text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors shadow-hover"
              >
                Start Selling
              </Link>
            </div>
            <div className="relative h-[400px] lg:h-[500px] rounded-[32px] overflow-hidden">
              <Image src="https://picsum.photos/seed/sellhero/800/1000" alt="Seller" fill className="object-cover" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold tracking-tight mb-4">Why sell on MarketNova?</h2>
            <p className="text-lg text-text-secondary">We provide everything you need to manage and scale your business.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 bg-surface-light rounded-2xl">
              <Globe className="w-10 h-10 text-rausch mb-4" />
              <h3 className="text-xl font-bold mb-2">Global Audience</h3>
              <p className="text-text-secondary">Reach millions of active buyers looking for unique, high-quality products.</p>
            </div>
            <div className="p-6 bg-surface-light rounded-2xl">
              <Store className="w-10 h-10 text-rausch mb-4" />
              <h3 className="text-xl font-bold mb-2">Custom Storefront</h3>
              <p className="text-text-secondary">Build your brand with a customizable storefront that showcases your unique identity.</p>
            </div>
            <div className="p-6 bg-surface-light rounded-2xl">
              <TrendingUp className="w-10 h-10 text-rausch mb-4" />
              <h3 className="text-xl font-bold mb-2">Powerful Analytics</h3>
              <p className="text-text-secondary">Track sales, monitor traffic, and understand your customers with detailed insights.</p>
            </div>
            <div className="p-6 bg-surface-light rounded-2xl">
              <ShieldCheck className="w-10 h-10 text-rausch mb-4" />
              <h3 className="text-xl font-bold mb-2">Secure Payments</h3>
              <p className="text-text-secondary">Get paid quickly and securely. We handle the fraud protection so you don't have to.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Pricing */}
      <section className="py-24 bg-surface-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold tracking-tight mb-4">Simple, transparent pricing</h2>
          <p className="text-lg text-text-secondary mb-12 max-w-2xl mx-auto">No hidden fees. You only pay when you make a sale.</p>
          
          <div className="bg-white rounded-[32px] p-12 max-w-3xl mx-auto shadow-card">
            <div className="flex flex-col md:flex-row justify-center items-center gap-12">
              <div className="text-center">
                <div className="text-6xl font-bold text-rausch mb-2">0<span className="text-2xl text-text-primary">%</span></div>
                <p className="font-medium text-text-secondary">Listing Fee</p>
              </div>
              <div className="hidden md:block w-px h-24 bg-border-gray/30"></div>
              <div className="text-center">
                <div className="text-6xl font-bold text-text-primary mb-2">5<span className="text-2xl text-text-secondary">%</span></div>
                <p className="font-medium text-text-secondary">Transaction Fee</p>
              </div>
              <div className="hidden md:block w-px h-24 bg-border-gray/30"></div>
              <div className="text-center">
                <div className="text-6xl font-bold text-text-primary mb-2">3<span className="text-2xl text-text-secondary">%</span></div>
                <p className="font-medium text-text-secondary">Payment Processing</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
