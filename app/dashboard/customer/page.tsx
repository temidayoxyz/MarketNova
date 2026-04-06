'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore, useDataStore } from '@/lib/store';
import { Package, Heart, Settings, MapPin } from 'lucide-react';

export default function CustomerDashboard() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { orders } = useDataStore();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (user && user.role !== 'customer') {
      router.push(`/dashboard/${user.role}`);
    } else if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  if (!isMounted || !user || user.role !== 'customer') return null;

  const myOrders = orders.filter(o => o.customerId === user.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user.name.split(' ')[0]}</h1>
        <p className="text-text-secondary mt-1">Manage your orders, wishlist, and account settings.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <Link href="/orders" className="bg-white border border-border-gray/30 rounded-2xl p-6 shadow-sm hover:shadow-card transition-shadow flex items-start gap-4">
          <div className="w-12 h-12 bg-surface-light rounded-full flex items-center justify-center shrink-0">
            <Package className="w-6 h-6 text-text-primary" />
          </div>
          <div>
            <h3 className="font-bold text-lg mb-1">My Orders</h3>
            <p className="text-sm text-text-secondary">Track, return, or buy things again</p>
          </div>
        </Link>
        <Link href="/wishlist" className="bg-white border border-border-gray/30 rounded-2xl p-6 shadow-sm hover:shadow-card transition-shadow flex items-start gap-4">
          <div className="w-12 h-12 bg-surface-light rounded-full flex items-center justify-center shrink-0">
            <Heart className="w-6 h-6 text-text-primary" />
          </div>
          <div>
            <h3 className="font-bold text-lg mb-1">Wishlist</h3>
            <p className="text-sm text-text-secondary">View your saved items</p>
          </div>
        </Link>
        <div className="bg-white border border-border-gray/30 rounded-2xl p-6 shadow-sm hover:shadow-card transition-shadow flex items-start gap-4 cursor-pointer">
          <div className="w-12 h-12 bg-surface-light rounded-full flex items-center justify-center shrink-0">
            <Settings className="w-6 h-6 text-text-primary" />
          </div>
          <div>
            <h3 className="font-bold text-lg mb-1">Account Settings</h3>
            <p className="text-sm text-text-secondary">Edit login, name, and mobile number</p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-border-gray/30 rounded-2xl p-8 shadow-sm">
        <h2 className="text-2xl font-bold mb-6">Recent Orders</h2>
        {myOrders.length > 0 ? (
          <div className="space-y-6">
            {myOrders.slice(0, 3).map(order => (
              <div key={order.id} className="border border-border-gray/30 rounded-xl p-6">
                <div className="flex flex-wrap justify-between items-center gap-4 border-b border-border-gray/30 pb-4 mb-4 text-sm">
                  <div>
                    <span className="text-text-secondary block">Order Placed</span>
                    <span className="font-medium">{new Date(order.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div>
                    <span className="text-text-secondary block">Total</span>
                    <span className="font-medium">${order.total.toFixed(2)}</span>
                  </div>
                  <div>
                    <span className="text-text-secondary block">Order #</span>
                    <span className="font-medium">{order.id}</span>
                  </div>
                  <div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-surface-light text-text-primary capitalize">
                      {order.status}
                    </span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm font-medium">{order.items.length} item(s)</p>
                  <Link href={`/orders/${order.id}`} className="text-rausch font-medium hover:underline text-sm">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
            {myOrders.length > 3 && (
              <div className="text-center pt-4">
                <Link href="/orders" className="text-text-primary font-medium hover:underline">
                  View all orders
                </Link>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-12 bg-surface-light rounded-xl">
            <Package className="w-12 h-12 text-text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-bold mb-2">No orders yet</h3>
            <p className="text-text-secondary mb-6">You haven't placed any orders.</p>
            <Link href="/search" className="bg-[#222222] text-white px-6 py-3 rounded-lg font-medium hover:bg-black transition-colors">
              Start Shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
