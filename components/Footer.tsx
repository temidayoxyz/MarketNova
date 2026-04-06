import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-surface-light border-t border-border-gray/30 pt-16 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="font-bold text-lg mb-4 text-text-primary">MarketNova</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              The modern marketplace for premium goods. Discover unique products from independent sellers around the world.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-base mb-4 text-text-primary">Shop</h4>
            <ul className="space-y-3 text-sm text-text-secondary">
              <li><Link href="/search?category=Electronics" className="hover:text-rausch transition-colors">Electronics</Link></li>
              <li><Link href="/search?category=Home" className="hover:text-rausch transition-colors">Home & Garden</Link></li>
              <li><Link href="/search?category=Clothing" className="hover:text-rausch transition-colors">Clothing</Link></li>
              <li><Link href="/search?category=Beauty" className="hover:text-rausch transition-colors">Beauty</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-base mb-4 text-text-primary">Sell</h4>
            <ul className="space-y-3 text-sm text-text-secondary">
              <li><Link href="/sell" className="hover:text-rausch transition-colors">Become a Vendor</Link></li>
              <li><Link href="/seller-guidelines" className="hover:text-rausch transition-colors">Seller Guidelines</Link></li>
              <li><Link href="/fees" className="hover:text-rausch transition-colors">Fees & Pricing</Link></li>
              <li><Link href="/seller-support" className="hover:text-rausch transition-colors">Seller Support</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-base mb-4 text-text-primary">Support</h4>
            <ul className="space-y-3 text-sm text-text-secondary">
              <li><Link href="/help" className="hover:text-rausch transition-colors">Help Center</Link></li>
              <li><Link href="/returns" className="hover:text-rausch transition-colors">Returns & Refunds</Link></li>
              <li><Link href="/contact" className="hover:text-rausch transition-colors">Contact Us</Link></li>
              <li><Link href="/privacy" className="hover:text-rausch transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border-gray/30 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-text-secondary">
            &copy; {new Date().getFullYear()} MarketNova. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-text-secondary">
            <Link href="/terms" className="hover:text-text-primary transition-colors">Terms</Link>
            <Link href="/sitemap" className="hover:text-text-primary transition-colors">Sitemap</Link>
            <Link href="/privacy" className="hover:text-text-primary transition-colors">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
