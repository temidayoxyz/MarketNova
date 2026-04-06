'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCartStore, useDataStore } from '@/lib/store';

export default function CartPage() {
  const { items, updateQuantity, removeItem } = useCartStore();
  const { products, vendors } = useDataStore();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  // Group items by vendor
  const cartDetails = items.map(item => {
    const product = products.find(p => p.id === item.productId);
    const vendor = product ? vendors.find(v => v.id === product.vendorId) : null;
    return { item, product, vendor };
  }).filter(detail => detail.product && detail.vendor);

  const itemsByVendor = cartDetails.reduce((acc, detail) => {
    const vendorId = detail.vendor!.id;
    if (!acc[vendorId]) {
      acc[vendorId] = { vendor: detail.vendor!, items: [] };
    }
    acc[vendorId].items.push(detail);
    return acc;
  }, {} as Record<string, { vendor: any, items: typeof cartDetails }>);

  const subtotal = cartDetails.reduce((sum, detail) => sum + (detail.product!.price * detail.item.quantity), 0);
  const shipping = subtotal > 0 ? 15.00 : 0; // Flat shipping for demo
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center w-full flex flex-col items-center">
        <div className="w-24 h-24 bg-surface-light rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="w-10 h-10 text-text-secondary" />
        </div>
        <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
        <p className="text-text-secondary mb-8 max-w-md">Looks like you haven't added anything to your cart yet. Discover great products from independent sellers.</p>
        <Link href="/search" className="bg-[#222222] text-white px-8 py-4 rounded-lg font-medium hover:bg-black transition-colors">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Cart Items */}
        <div className="flex-1">
          {Object.values(itemsByVendor).map(({ vendor, items }) => (
            <div key={vendor.id} className="mb-8 bg-white border border-border-gray/30 rounded-2xl overflow-hidden shadow-sm">
              <div className="bg-surface-light px-6 py-4 border-b border-border-gray/30 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full overflow-hidden relative">
                  <Image src={vendor.logo} alt={vendor.storeName} fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
                <span className="font-semibold">Sold by {vendor.storeName}</span>
              </div>
              
              <div className="divide-y divide-border-gray/20">
                {items.map(({ item, product }) => (
                  <div key={item.productId} className="p-6 flex flex-col sm:flex-row gap-6">
                    <Link href={`/product/${product!.id}`} className="shrink-0 relative w-24 h-24 rounded-lg overflow-hidden bg-surface-light">
                      <Image src={product!.images[0]} alt={product!.name} fill className="object-cover" referrerPolicy="no-referrer" />
                    </Link>
                    
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <Link href={`/product/${product!.id}`} className="font-semibold text-lg hover:underline line-clamp-2">
                            {product!.name}
                          </Link>
                          <p className="text-sm text-text-secondary mt-1">{product!.category}</p>
                        </div>
                        <span className="font-bold text-lg">${(product!.price * item.quantity).toFixed(2)}</span>
                      </div>
                      
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center border border-border-gray/50 rounded-lg">
                          <button 
                            onClick={() => updateQuantity(item.productId, Math.max(1, item.quantity - 1))}
                            className="px-3 py-1 text-text-secondary hover:text-text-primary transition-colors"
                          >
                            -
                          </button>
                          <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.productId, Math.min(product!.inventory, item.quantity + 1))}
                            className="px-3 py-1 text-text-secondary hover:text-text-primary transition-colors"
                          >
                            +
                          </button>
                        </div>
                        
                        <button 
                          onClick={() => removeItem(item.productId)}
                          className="text-text-secondary hover:text-error transition-colors p-2"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-96 shrink-0">
          <div className="bg-white border border-border-gray/30 rounded-2xl p-6 shadow-card sticky top-28">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
            
            <div className="space-y-4 text-sm mb-6">
              <div className="flex justify-between">
                <span className="text-text-secondary">Subtotal</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Shipping estimate</span>
                <span className="font-medium">${shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Tax estimate</span>
                <span className="font-medium">Calculated at checkout</span>
              </div>
            </div>
            
            <div className="border-t border-border-gray/30 pt-4 mb-8">
              <div className="flex justify-between items-center">
                <span className="font-bold text-lg">Total</span>
                <span className="font-bold text-xl">${total.toFixed(2)}</span>
              </div>
            </div>
            
            <Link 
              href="/checkout"
              className="w-full bg-rausch hover:bg-rausch-deep text-white py-4 rounded-xl font-bold text-lg transition-colors shadow-hover flex items-center justify-center gap-2"
            >
              Proceed to Checkout <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
