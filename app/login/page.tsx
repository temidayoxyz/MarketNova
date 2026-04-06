'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store';
import { MOCK_USERS } from '@/lib/mock-data';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuthStore();
  const [email, setEmail] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(email);
    const user = MOCK_USERS.find(u => u.email === email);
    if (user) {
      router.push(`/dashboard/${user.role}`);
    } else {
      alert('User not found. Try alice@example.com, bob@example.com, or admin@example.com');
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white border border-border-gray/30 rounded-2xl p-8 shadow-card">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-full bg-rausch flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">M</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Welcome to MarketNova</h1>
          <p className="text-text-secondary mt-2">Sign in to your account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Email Address</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-border-gray/50 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-text-primary"
              placeholder="alice@example.com"
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-rausch hover:bg-rausch-deep text-white py-3.5 rounded-lg font-bold transition-colors shadow-hover"
          >
            Continue
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-border-gray/30">
          <p className="text-sm font-medium mb-3 text-text-secondary">Demo Accounts:</p>
          <ul className="space-y-2 text-sm">
            <li><button onClick={() => setEmail('alice@example.com')} className="text-rausch hover:underline">Customer: alice@example.com</button></li>
            <li><button onClick={() => setEmail('bob@example.com')} className="text-rausch hover:underline">Vendor: bob@example.com</button></li>
            <li><button onClick={() => setEmail('admin@example.com')} className="text-rausch hover:underline">Admin: admin@example.com</button></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
