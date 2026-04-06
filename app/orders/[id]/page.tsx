'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useAuthStore, useDataStore } from '@/lib/store';
import { ArrowLeft, Package, Truck, CreditCard } from 'lucide-react';

export default function OrderDetailsPage() {
  const params = useParams();
  const orderId = params.id as string;
  const router = useRouter();
  
  const { user } = useAuthStore();
  const { orders, products, vendors } = useDataStore();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  if (!isMounted || !user) return null;

  const order = orders.find(o => o.id === orderId);

  if (!order) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center w-full">
        <h1 className="text-2xl font-bold mb-4">Order not found</h1>
        <Link href="/orders" className="text-rausch hover:underline">Return to orders</Link>
      </div>
    );
  }

  // Ensure user is authorized to view this order
  if (user.role === 'customer' && order.customerId !== user.id) {
    return <div className="p-8 text-center text-error">Unauthorized</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
      <Link href={user.role === 'customer' ? "/orders" : `/dashboard/${user.role}`} className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Orders
      </Link>
      
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Order Details</h1>
          <p className="text-text-secondary mt-1">Order #{order.id} • Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
        </div>
        <div>
          <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-bold bg-surface-light text-text-primary capitalize">
            Status: {order.status}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div className="bg-white border border-border-gray/30 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <MapPin className="w-5 h-5 text-text-secondary" />
            <h3 className="font-bold">Shipping Address</h3>
          </div>
          <p className="text-text-secondary text-sm leading-relaxed">
            {user.name}<br />
            {order.shippingAddress}
          </p>
        </div>
        <div className="bg-white border border-border-gray/30 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <CreditCard className="w-5 h-5 text-text-secondary" />
            <h3 className="font-bold">Payment Method</h3>
          </div>
          <p className="text-text-secondary text-sm leading-relaxed">
            Visa ending in 4242<br />
            Total: ${order.total.toFixed(2)}
          </p>
        </div>
        <div className="bg-white border border-border-gray/30 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Truck className="w-5 h-5 text-text-secondary" />
            <h3 className="font-bold">Delivery Method</h3>
          </div>
          <p className="text-text-secondary text-sm leading-relaxed">
            Standard Shipping<br />
            Estimated delivery: 3-5 business days
          </p>
        </div>
      </div>

      <div className="bg-white border border-border-gray/30 rounded-2xl overflow-hidden shadow-sm">
        <div className="bg-surface-light px-6 py-4 border-b border-border-gray/30">
          <h3 className="font-bold">Items Ordered</h3>
        </div>
        <div className="divide-y divide-border-gray/20">
          {order.items.map((item, idx) => {
            const product = products.find(p => p.id === item.productId);
            const vendor = vendors.find(v => v.id === item.vendorId);
            if (!product) return null;
            
            return (
              <div key={idx} className="p-6 flex flex-col sm:flex-row gap-6">
                <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0 bg-surface-light relative">
                  <Image src={product.images[0]} alt={product.name} fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <Link href={`/product/${product.id}`} className="font-semibold text-lg hover:underline line-clamp-2">
                        {product.name}
                      </Link>
                      <p className="text-sm text-text-secondary mt-1">Sold by: {vendor?.storeName}</p>
                    </div>
                    <span className="font-bold text-lg">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm text-text-secondary">Qty: {item.quantity} @ ${item.price.toFixed(2)} each</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="bg-surface-light px-6 py-6 border-t border-border-gray/30">
          <div className="w-full md:w-1/2 ml-auto space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-text-secondary">Subtotal</span>
              <span className="font-medium">${(order.total - 15).toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Shipping</span>
              <span className="font-medium">$15.00</span>
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-border-gray/30">
              <span className="font-bold text-base">Grand Total</span>
              <span className="font-bold text-xl">${order.total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Need to import MapPin since it wasn't in the initial import
import { MapPin } from 'lucide-react';
