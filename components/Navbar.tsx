'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ShoppingBag, Heart, Search, User, Menu, LogOut } from 'lucide-react';
import { useAuthStore, useCartStore, useWishlistStore } from '@/lib/store';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const cartItems = useCartStore(state => state.items);
  const wishlistItems = useWishlistStore(state => state.items);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-border-gray/30 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-rausch flex items-center justify-center">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-rausch">MarketNova</span>
            </Link>
          </div>

          {/* Search Bar (Desktop) */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <form onSubmit={handleSearch} className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-text-secondary" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-11 pr-4 py-3 border border-border-gray/50 rounded-full leading-5 bg-surface-light text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-text-primary focus:bg-white transition-all duration-200 shadow-[rgba(0,0,0,0.02)_0px_0px_0px_1px,rgba(0,0,0,0.04)_0px_2px_6px,rgba(0,0,0,0.1)_0px_4px_8px]"
                placeholder="Search for products, brands, or vendors..."
              />
              <button type="submit" className="absolute inset-y-1 right-1 bg-rausch text-white rounded-full px-4 py-2 text-sm font-medium hover:bg-rausch-deep transition-colors">
                Search
              </button>
            </form>
          </div>

          {/* Right Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {isMounted && (
              <>
                <Link href="/wishlist" className="text-text-primary hover:text-rausch transition-colors relative">
                  <Heart className="h-6 w-6" />
                  {wishlistItems.length > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-rausch text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                      {wishlistItems.length}
                    </span>
                  )}
                </Link>
                
                <Link href="/cart" className="text-text-primary hover:text-rausch transition-colors relative">
                  <ShoppingBag className="h-6 w-6" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-rausch text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </Link>

                {user ? (
                  <div className="relative group">
                    <button className="flex items-center gap-2 border border-border-gray/50 rounded-full p-1 pr-3 hover:shadow-hover transition-shadow">
                      <div className="w-8 h-8 rounded-full bg-surface-light flex items-center justify-center overflow-hidden">
                        {user.avatar ? (
                          <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                        ) : (
                          <User className="h-5 w-5 text-text-secondary" />
                        )}
                      </div>
                      <span className="text-sm font-medium">{user.name.split(' ')[0]}</span>
                    </button>
                    
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-hover py-2 hidden group-hover:block border border-border-gray/20">
                      <Link href={`/dashboard/${user.role}`} className="block px-4 py-2 text-sm text-text-primary hover:bg-surface-light">
                        Dashboard
                      </Link>
                      <Link href="/orders" className="block px-4 py-2 text-sm text-text-primary hover:bg-surface-light">
                        My Orders
                      </Link>
                      <hr className="my-1 border-border-gray/30" />
                      <button 
                        onClick={logout}
                        className="w-full text-left px-4 py-2 text-sm text-error hover:bg-surface-light flex items-center gap-2"
                      >
                        <LogOut className="h-4 w-4" /> Sign Out
                      </button>
                    </div>
                  </div>
                ) : (
                  <Link href="/login" className="text-sm font-medium text-text-primary hover:text-rausch transition-colors">
                    Sign In
                  </Link>
                )}
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-4">
            {isMounted && (
              <Link href="/cart" className="text-text-primary relative">
                <ShoppingBag className="h-6 w-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-rausch text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            )}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-text-primary hover:text-rausch"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-border-gray/30 px-4 pt-2 pb-4 space-y-4">
          <form onSubmit={handleSearch} className="relative w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-text-secondary" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-border-gray/50 rounded-full leading-5 bg-surface-light text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-text-primary"
              placeholder="Search..."
            />
          </form>
          
          <div className="flex flex-col space-y-3">
            {isMounted && user ? (
              <>
                <Link href={`/dashboard/${user.role}`} className="text-base font-medium text-text-primary">Dashboard</Link>
                <Link href="/orders" className="text-base font-medium text-text-primary">My Orders</Link>
                <Link href="/wishlist" className="text-base font-medium text-text-primary">Wishlist</Link>
                <button onClick={logout} className="text-left text-base font-medium text-error">Sign Out</button>
              </>
            ) : (
              <Link href="/login" className="text-base font-medium text-text-primary">Sign In / Register</Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
