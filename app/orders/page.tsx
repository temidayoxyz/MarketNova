'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useAuthStore, useDataStore } from '@/lib/store';
import { Package } from 'lucide-react';

export default function OrdersPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { orders, products } = useDataStore();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  if (!isMounted || !user) return null;

  const myOrders = orders.filter(o => o.customerId === user.id).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Your Orders</h1>

      {myOrders.length > 0 ? (
        <div className="space-y-8">
          {myOrders.map(order => (
            <div key={order.id} className="bg-white border border-border-gray/30 rounded-2xl overflow-hidden shadow-sm">
              <div className="bg-surface-light px-6 py-4 border-b border-border-gray/30 flex flex-wrap justify-between items-center gap-4 text-sm">
                <div className="flex gap-8">
                  <div>
                    <span className="text-text-secondary block uppercase text-xs font-bold tracking-wider mb-1">Order Placed</span>
                    <span className="font-medium">{new Date(order.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div>
                    <span className="text-text-secondary block uppercase text-xs font-bold tracking-wider mb-1">Total</span>
                    <span className="font-medium">${order.total.toFixed(2)}</span>
                  </div>
                  <div>
                    <span className="text-text-secondary block uppercase text-xs font-bold tracking-wider mb-1">Ship To</span>
                    <span className="font-medium text-rausch hover:underline cursor-pointer">{user.name}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-text-secondary block uppercase text-xs font-bold tracking-wider mb-1">Order # {order.id}</span>
                  <div className="flex gap-2">
                    <Link href={`/orders/${order.id}`} className="text-rausch font-medium hover:underline">View order details</Link>
                    <span className="text-border-gray">|</span>
                    <Link href="#" className="text-rausch font-medium hover:underline">Invoice</Link>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-bold text-lg mb-4 capitalize">Status: {order.status}</h3>
                <div className="space-y-6">
                  {order.items.map((item, idx) => {
                    const product = products.find(p => p.id === item.productId);
                    if (!product) return null;
                    return (
                      <div key={idx} className="flex gap-6">
                        <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0 bg-surface-light relative">
                          <Image src={product.images[0]} alt={product.name} fill className="object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <div className="flex-1">
                          <Link href={`/product/${product.id}`} className="font-semibold text-lg hover:underline text-text-primary line-clamp-2 mb-1">
                            {product.name}
                          </Link>
                          <p className="text-sm text-text-secondary mb-2">Qty: {item.quantity}</p>
                          <div className="flex gap-3 mt-2">
                            <button className="bg-[#222222] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-black transition-colors">
                              Buy it again
                            </button>
                            <button className="bg-white border border-border-gray/50 text-text-primary px-4 py-2 rounded-lg text-sm font-medium hover:bg-surface-light transition-colors">
                              View your item
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-surface-light rounded-2xl">
          <Package className="w-16 h-16 text-text-secondary mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">No orders yet</h3>
          <p className="text-text-secondary mb-8">You haven't placed any orders.</p>
          <Link href="/search" className="bg-[#222222] text-white px-8 py-4 rounded-lg font-medium hover:bg-black transition-colors">
            Start Shopping
          </Link>
        </div>
      )}
    </div>
  );
}
