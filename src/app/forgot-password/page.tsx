"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2, Mail, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.toLowerCase().trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Something went wrong. Please try again.');
      } else {
        setIsSuccess(true);
      }
    } catch (err) {
      setError('An error occurred. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="auth-shell">
      <Link href="/login" className="auth-back-link">
        <ArrowLeft size={16} />
        Back to Login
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

        {!isSuccess ? (
          <>
            <h1 className="font-display text-3xl text-charcoal mb-3">Forgot Password</h1>
            <p className="text-graphite text-sm mb-10 leading-relaxed">
              Enter your registered email address and we&apos;ll send you a link to reset your password.
            </p>

            {error && (
              <div className="mb-6 p-3 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6 text-left">
              <div>
                <label htmlFor="forgot-email" className="input-label">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail size={18} className="text-rose" />
                  </div>
                  <input
                    id="forgot-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="hello@example.com"
                    className="input-field pl-12 shadow-inner shadow-black/5 focus-visible:bg-white"
                  />
                </div>
              </div>

              <button type="submit" disabled={isLoading} className="auth-submit">
                {isLoading ? (
                  <><Loader2 size={16} className="animate-spin" /> Sending...</>
                ) : (
                  'Send Reset Link'
                )}
              </button>
            </form>

            <p className="mt-8 text-graphite text-xs">
              Remember your password?{' '}
              <Link href="/login" className="text-bronze font-bold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 rounded-sm">
                Sign In
              </Link>
            </p>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-green-50 border-2 border-green-200 flex items-center justify-center">
              <CheckCircle size={32} className="text-green-500" />
            </div>
            <h2 className="font-display text-2xl text-charcoal mb-3">Check Your Email</h2>
            <p className="text-graphite text-sm leading-relaxed mb-8">
              If an account with <strong className="text-charcoal">{email}</strong> exists, we&apos;ve sent a password reset link to your inbox. Please check your email and follow the instructions.
            </p>
            <div className="space-y-3">
              <Link href="/login" className="auth-submit">
                Back to Login
              </Link>
              <button
                type="button"
                onClick={() => { setIsSuccess(false); setEmail(''); }}
                className="w-full text-graphite hover:text-bronze text-xs font-bold tracking-wider uppercase py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 rounded-sm"
              >
                Try a different email
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </main>
  );
}
