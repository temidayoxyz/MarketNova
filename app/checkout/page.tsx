'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore, useDataStore, useAuthStore } from '@/lib/store';
import { CheckCircle, CreditCard, Truck, MapPin } from 'lucide-react';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart } = useCartStore();
  const { products, addOrder } = useDataStore();
  const { user } = useAuthStore();
  
  const [isMounted, setIsMounted] = useState(false);
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (items.length === 0) {
      router.push('/cart');
    }
  }, [items.length, router]);

  if (!isMounted || items.length === 0) return null;

  const subtotal = items.reduce((sum, item) => {
    const product = products.find(p => p.id === item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
  const shipping = 15.00;
  const total = subtotal + shipping;

  const handlePlaceOrder = () => {
    setIsProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
      // Create orders per vendor
      const itemsByVendor = items.reduce((acc, item) => {
        const product = products.find(p => p.id === item.productId);
        if (product) {
          if (!acc[product.vendorId]) acc[product.vendorId] = [];
          acc[product.vendorId].push({ ...item, price: product.price, vendorId: product.vendorId });
        }
        return acc;
      }, {} as Record<string, any[]>);

      Object.entries(itemsByVendor).forEach(([vendorId, vendorItems]) => {
        const orderTotal = vendorItems.reduce((sum, item) => sum + (item.price * item.quantity), 0) + (shipping / Object.keys(itemsByVendor).length);
        
        addOrder({
          id: `ORD-${Math.floor(Math.random() * 1000000)}`,
          customerId: user?.id || 'guest',
          items: vendorItems,
          total: orderTotal,
          status: 'pending',
          createdAt: new Date().toISOString(),
          shippingAddress: '123 Main St, City, Country',
        });
      });

      clearCart();
      router.push('/checkout/success');
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Checkout Steps */}
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight mb-8">Checkout</h1>
          
          <div className="space-y-8">
            {/* Step 1: Shipping */}
            <div className={`border rounded-2xl p-6 ${step === 1 ? 'border-text-primary shadow-card' : 'border-border-gray/30 opacity-70'}`}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step === 1 ? 'bg-text-primary text-white' : 'bg-surface-light text-text-secondary'}`}>1</div>
                <h2 className="text-xl font-bold">Shipping Information</h2>
              </div>
              
              {step === 1 && (
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">First Name</label>
                      <input required type="text" className="w-full border border-border-gray/50 rounded-lg px-3 py-2" defaultValue={user?.name.split(' ')[0] || ''} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Last Name</label>
                      <input required type="text" className="w-full border border-border-gray/50 rounded-lg px-3 py-2" defaultValue={user?.name.split(' ')[1] || ''} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Address</label>
                    <input required type="text" className="w-full border border-border-gray/50 rounded-lg px-3 py-2" defaultValue="123 Main St" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">City</label>
                      <input required type="text" className="w-full border border-border-gray/50 rounded-lg px-3 py-2" defaultValue="San Francisco" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Postal Code</label>
                      <input required type="text" className="w-full border border-border-gray/50 rounded-lg px-3 py-2" defaultValue="94105" />
                    </div>
                  </div>
                  <button type="submit" className="mt-4 bg-[#222222] text-white px-6 py-3 rounded-lg font-medium hover:bg-black transition-colors">
                    Continue to Delivery
                  </button>
                </form>
              )}
              {step > 1 && (
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-text-secondary">
                    <MapPin className="w-4 h-4" /> 123 Main St, San Francisco, 94105
                  </div>
                  <button onClick={() => setStep(1)} className="text-rausch font-medium hover:underline">Edit</button>
                </div>
              )}
            </div>

            {/* Step 2: Delivery */}
            <div className={`border rounded-2xl p-6 ${step === 2 ? 'border-text-primary shadow-card' : 'border-border-gray/30 opacity-70'}`}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step === 2 ? 'bg-text-primary text-white' : 'bg-surface-light text-text-secondary'}`}>2</div>
                <h2 className="text-xl font-bold">Delivery Method</h2>
              </div>
              
              {step === 2 && (
                <div className="space-y-4">
                  <label className="flex items-center justify-between p-4 border border-text-primary rounded-xl cursor-pointer bg-surface-light/50">
                    <div className="flex items-center gap-3">
                      <input type="radio" name="delivery" defaultChecked className="w-4 h-4 text-rausch focus:ring-rausch" />
                      <div>
                        <div className="font-semibold">Standard Shipping</div>
                        <div className="text-sm text-text-secondary">3-5 business days</div>
                      </div>
                    </div>
                    <span className="font-medium">$15.00</span>
                  </label>
                  <button onClick={() => setStep(3)} className="mt-4 bg-[#222222] text-white px-6 py-3 rounded-lg font-medium hover:bg-black transition-colors">
                    Continue to Payment
                  </button>
                </div>
              )}
              {step > 2 && (
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-text-secondary">
                    <Truck className="w-4 h-4" /> Standard Shipping (3-5 days)
                  </div>
                  <button onClick={() => setStep(2)} className="text-rausch font-medium hover:underline">Edit</button>
                </div>
              )}
            </div>

            {/* Step 3: Payment */}
            <div className={`border rounded-2xl p-6 ${step === 3 ? 'border-text-primary shadow-card' : 'border-border-gray/30 opacity-70'}`}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step === 3 ? 'bg-text-primary text-white' : 'bg-surface-light text-text-secondary'}`}>3</div>
                <h2 className="text-xl font-bold">Payment</h2>
              </div>
              
              {step === 3 && (
                <div className="space-y-4">
                  <div className="p-4 border border-border-gray/50 rounded-xl bg-surface-light/30">
                    <div className="flex items-center gap-2 mb-4 text-text-secondary">
                      <CreditCard className="w-5 h-5" /> Mock Payment Interface
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Card Number</label>
                        <input type="text" className="w-full border border-border-gray/50 rounded-lg px-3 py-2" placeholder="•••• •••• •••• ••••" defaultValue="4242 4242 4242 4242" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-1">Expiry</label>
                          <input type="text" className="w-full border border-border-gray/50 rounded-lg px-3 py-2" placeholder="MM/YY" defaultValue="12/25" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">CVC</label>
                          <input type="text" className="w-full border border-border-gray/50 rounded-lg px-3 py-2" placeholder="123" defaultValue="123" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={handlePlaceOrder} 
                    disabled={isProcessing}
                    className="w-full mt-4 bg-rausch hover:bg-rausch-deep text-white px-6 py-4 rounded-xl font-bold text-lg transition-colors shadow-hover disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {isProcessing ? 'Processing...' : `Pay $${total.toFixed(2)}`}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div className="w-full lg:w-96 shrink-0">
          <div className="bg-surface-light rounded-2xl p-6 sticky top-28">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2">
              {items.map(item => {
                const product = products.find(p => p.id === item.productId);
                if (!product) return null;
                return (
                  <div key={item.productId} className="flex gap-4">
                    <div className="relative w-16 h-16 rounded-md overflow-hidden shrink-0">
                      <img src={product.images[0]} alt={product.name} className="object-cover w-full h-full" />
                      <div className="absolute -top-2 -right-2 bg-text-secondary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                        {item.quantity}
                      </div>
                    </div>
                    <div className="flex-1 text-sm">
                      <p className="font-medium line-clamp-2">{product.name}</p>
                      <p className="text-text-secondary mt-1">${product.price.toFixed(2)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="space-y-3 text-sm border-t border-border-gray/30 pt-4 mb-4">
              <div className="flex justify-between">
                <span className="text-text-secondary">Subtotal</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Shipping</span>
                <span className="font-medium">${shipping.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="border-t border-border-gray/30 pt-4">
              <div className="flex justify-between items-center">
                <span className="font-bold text-lg">Total</span>
                <span className="font-bold text-xl">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
