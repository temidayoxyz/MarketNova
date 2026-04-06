'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore, useDataStore } from '@/lib/store';
import { DollarSign, Package, ShoppingCart, TrendingUp } from 'lucide-react';

export default function VendorDashboard() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { vendors, products, orders } = useDataStore();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (user && user.role !== 'vendor') {
      router.push(`/dashboard/${user.role}`);
    } else if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  if (!isMounted || !user || user.role !== 'vendor') return null;

  const vendorProfile = vendors.find(v => v.userId === user.id);
  const vendorProducts = products.filter(p => p.vendorId === vendorProfile?.id);
  
  // Find orders containing this vendor's products
  const vendorOrders = orders.filter(o => o.items.some(i => i.vendorId === vendorProfile?.id));
  
  const totalRevenue = vendorOrders.reduce((sum, order) => {
    const vendorItems = order.items.filter(i => i.vendorId === vendorProfile?.id);
    return sum + vendorItems.reduce((itemSum, item) => itemSum + (item.price * item.quantity), 0);
  }, 0);

  if (!vendorProfile) {
    return <div className="p-8">Vendor profile not found. Please contact support.</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{vendorProfile.storeName} Dashboard</h1>
          <p className="text-text-secondary mt-1">Manage your store, products, and orders.</p>
        </div>
        <div className="flex gap-4">
          <Link href={`/vendor/${vendorProfile.id}`} className="bg-white border border-border-gray/50 text-text-primary px-4 py-2 rounded-lg font-medium hover:bg-surface-light transition-colors">
            View Storefront
          </Link>
          <button className="bg-rausch hover:bg-rausch-deep text-white px-4 py-2 rounded-lg font-medium transition-colors">
            Add Product
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="bg-white border border-border-gray/30 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-text-secondary">Total Revenue</h3>
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <p className="text-3xl font-bold">${totalRevenue.toFixed(2)}</p>
        </div>
        <div className="bg-white border border-border-gray/30 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-text-secondary">Total Orders</h3>
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-blue-600" />
            </div>
          </div>
          <p className="text-3xl font-bold">{vendorOrders.length}</p>
        </div>
        <div className="bg-white border border-border-gray/30 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-text-secondary">Active Products</h3>
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
              <Package className="w-5 h-5 text-purple-600" />
            </div>
          </div>
          <p className="text-3xl font-bold">{vendorProducts.length}</p>
        </div>
        <div className="bg-white border border-border-gray/30 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-text-secondary">Store Rating</h3>
            <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-yellow-600" />
            </div>
          </div>
          <p className="text-3xl font-bold">{vendorProfile.rating.toFixed(1)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Orders */}
        <div className="bg-white border border-border-gray/30 rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Recent Orders</h2>
            <button className="text-rausch text-sm font-medium hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            {vendorOrders.slice(0, 5).map(order => (
              <div key={order.id} className="flex justify-between items-center p-4 border border-border-gray/30 rounded-xl">
                <div>
                  <p className="font-medium">{order.id}</p>
                  <p className="text-sm text-text-secondary">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-surface-light text-text-primary capitalize mb-1">
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
            {vendorOrders.length === 0 && (
              <p className="text-text-secondary text-center py-4">No orders yet.</p>
            )}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white border border-border-gray/30 rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Your Products</h2>
            <button className="text-rausch text-sm font-medium hover:underline">Manage</button>
          </div>
          <div className="space-y-4">
            {vendorProducts.slice(0, 5).map(product => (
              <div key={product.id} className="flex items-center gap-4 p-4 border border-border-gray/30 rounded-xl">
                <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-surface-light">
                  <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{product.name}</p>
                  <p className="text-sm text-text-secondary">${product.price.toFixed(2)} • {product.inventory} in stock</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
