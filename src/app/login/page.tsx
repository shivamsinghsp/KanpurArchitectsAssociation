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
    <main className="auth-shell">
      <Link href="/" className="auth-back-link">
        <ArrowLeft size={16} />
        Back to Home
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="auth-card"
      >
        <div className="flex justify-center mb-8">
          <div className="relative w-20 h-20">
            <Image src="/Logo.png" alt="Logo" fill className="object-contain" sizes="80px" />
          </div>
        </div>

        <h1 className="font-display text-3xl text-charcoal mb-3">Members Login</h1>
        <p className="text-graphite text-sm mb-10 leading-relaxed">
          Sign in to manage your architect profile and portfolio.
        </p>

        {error && (
          <div className="mb-6 p-3 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 text-left">
          <div>
            <label htmlFor="login-email" className="input-label">Email Address</label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="hello@example.com"
              className="input-field"
            />
          </div>

          <div>
            <label htmlFor="login-password" className="input-label">Password</label>
            <input
              id="login-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="input-field"
            />
            <div className="flex justify-end mt-2">
              <Link href="/forgot-password" className="text-bronze text-[11px] font-bold tracking-wide hover:underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 rounded-sm">
                Forgot Password?
              </Link>
            </div>
          </div>

          <button type="submit" disabled={isLoading} className="auth-submit">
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
