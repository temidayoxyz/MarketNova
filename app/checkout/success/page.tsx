'use client';

import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export default function CheckoutSuccessPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-32 text-center w-full flex flex-col items-center">
      <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-8">
        <CheckCircle className="w-12 h-12 text-green-600" />
      </div>
      <h1 className="text-4xl font-bold mb-4 tracking-tight">Order Confirmed!</h1>
      <p className="text-lg text-text-secondary mb-8 max-w-lg">
        Thank you for your purchase. We've received your order and the vendors are preparing your items for shipment.
      </p>
      
      <div className="flex gap-4">
        <Link href="/orders" className="bg-[#222222] text-white px-8 py-4 rounded-lg font-medium hover:bg-black transition-colors">
          View Orders
        </Link>
        <Link href="/search" className="bg-white text-text-primary border border-border-gray/50 px-8 py-4 rounded-lg font-medium hover:bg-surface-light transition-colors">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
