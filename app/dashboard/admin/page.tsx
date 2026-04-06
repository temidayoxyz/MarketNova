'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore, useDataStore } from '@/lib/store';
import { Users, Store, Package, DollarSign } from 'lucide-react';

export default function AdminDashboard() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { vendors, products, orders } = useDataStore();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (user && user.role !== 'admin') {
      router.push(`/dashboard/${user.role}`);
    } else if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  if (!isMounted || !user || user.role !== 'admin') return null;

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-text-secondary mt-1">Platform overview and management.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="bg-white border border-border-gray/30 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-text-secondary">Total Platform Revenue</h3>
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <p className="text-3xl font-bold">${totalRevenue.toFixed(2)}</p>
        </div>
        <div className="bg-white border border-border-gray/30 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-text-secondary">Active Vendors</h3>
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Store className="w-5 h-5 text-blue-600" />
            </div>
          </div>
          <p className="text-3xl font-bold">{vendors.length}</p>
        </div>
        <div className="bg-white border border-border-gray/30 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-text-secondary">Total Products</h3>
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
              <Package className="w-5 h-5 text-purple-600" />
            </div>
          </div>
          <p className="text-3xl font-bold">{products.length}</p>
        </div>
        <div className="bg-white border border-border-gray/30 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-text-secondary">Total Orders</h3>
            <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5 text-yellow-600" />
            </div>
          </div>
          <p className="text-3xl font-bold">{orders.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Vendors List */}
        <div className="bg-white border border-border-gray/30 rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Vendors</h2>
            <button className="text-rausch text-sm font-medium hover:underline">Manage</button>
          </div>
          <div className="space-y-4">
            {vendors.map(vendor => (
              <div key={vendor.id} className="flex justify-between items-center p-4 border border-border-gray/30 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-surface-light overflow-hidden">
                    <img src={vendor.logo} alt={vendor.storeName} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-medium">{vendor.storeName}</p>
                    <p className="text-sm text-text-secondary">Rating: {vendor.rating}</p>
                  </div>
                </div>
                <button className="text-sm font-medium text-text-secondary hover:text-text-primary">View</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
