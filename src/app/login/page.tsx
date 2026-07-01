"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/architect-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        router.push('/dashboard');
        router.refresh();
      } else {
        setError(data.error || 'Invalid login credentials');
      }
    } catch (err) {
      setError('An error occurred during login.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F5F3EE] flex flex-col items-center justify-center p-6 selection:bg-[#B78B5A] selection:text-white relative">
      <Link href="/" className="absolute top-8 left-8 md:top-12 md:left-12 flex items-center gap-2 text-[#867C7D] hover:text-[#B78B5A] transition-colors text-[11px] font-bold tracking-[0.2em] uppercase z-10">
        <ArrowLeft size={16} />
        Back to Home
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-[24px] shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-charcoal/5 p-10 md:p-12 text-center"
      >
        <div className="flex justify-center mb-8">
          <div className="relative w-20 h-20">
             <Image src="/Logo.png" alt="Logo" fill className="object-contain" />
          </div>
        </div>

        <h1 className="font-display text-3xl text-charcoal mb-3">Members Login</h1>
        <p className="text-[#867C7D] text-sm mb-10 leading-relaxed">
          Sign in to manage your architect profile and portfolio.
        </p>

        {error && (
          <div className="mb-6 p-3 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 text-left">
          <div>
            <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Email Address</label>
            <input 
              type="email" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="hello@example.com" 
              className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" 
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Password</label>
            <input 
              type="password" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              className="w-full px-4 py-3 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal focus:outline-none focus:border-[#867C7D]/30 transition-colors" 
            />
            <div className="flex justify-end mt-2">
              <Link href="/forgot-password" className="text-[#B78B5A] text-[11px] font-bold tracking-wide hover:underline transition-colors">
                Forgot Password?
              </Link>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 bg-charcoal hover:bg-[#2A2A2A] text-white py-4 rounded-xl text-[12px] font-bold tracking-[0.2em] uppercase transition-colors disabled:opacity-70 mt-4"
          >
            {isLoading ? (
              <><Loader2 size={16} className="animate-spin" /> Authenticating...</>
            ) : (
              'Login'
            )}
          </button>
        </form>
      </motion.div>
    </main>
  );
}
