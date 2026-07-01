"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2, Lock, CheckCircle, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get('token');

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (!token) {
      setError('Invalid reset link. No token was provided.');
    }
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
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

      {!isSuccess ? (
        <>
          <h1 className="font-display text-3xl text-charcoal mb-3">Reset Password</h1>
          <p className="text-[#867C7D] text-sm mb-10 leading-relaxed">
            Enter your new password below.
          </p>

          {error && (
            <div className="mb-6 p-3 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm flex items-center gap-2 justify-center">
              <AlertTriangle size={16} />
              {error}
            </div>
          )}

          {!token ? (
            <div className="text-center py-8">
              <p className="text-[#867C7D] text-sm mb-6">This reset link is invalid or has expired.</p>
              <Link
                href="/forgot-password"
                className="inline-flex items-center justify-center gap-2 bg-charcoal hover:bg-[#2A2A2A] text-white py-3 px-8 rounded-xl text-[12px] font-bold tracking-[0.2em] uppercase transition-colors"
              >
                Request New Link
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 text-left">
              <div>
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">New Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock size={18} className="text-[#A89292]" />
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    minLength={6}
                    className="w-full pl-12 pr-4 py-3.5 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal text-sm focus:outline-none focus:border-[#867C7D]/30 focus:bg-white transition-all shadow-inner shadow-black/5"
                  />
                </div>
                <p className="text-[10px] text-[#A89292] mt-1.5 ml-1">Minimum 6 characters</p>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2">Confirm Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock size={18} className="text-[#A89292]" />
                  </div>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    minLength={6}
                    className="w-full pl-12 pr-4 py-3.5 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal text-sm focus:outline-none focus:border-[#867C7D]/30 focus:bg-white transition-all shadow-inner shadow-black/5"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 bg-charcoal hover:bg-[#2A2A2A] text-white py-4 rounded-xl text-[12px] font-bold tracking-[0.2em] uppercase transition-colors disabled:opacity-70 mt-4"
              >
                {isLoading ? (
                  <><Loader2 size={16} className="animate-spin" /> Resetting...</>
                ) : (
                  'Reset Password'
                )}
              </button>
            </form>
          )}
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
          <h2 className="font-display text-2xl text-charcoal mb-3">Password Reset!</h2>
          <p className="text-[#867C7D] text-sm leading-relaxed mb-8">
            Your password has been successfully reset. You can now log in with your new password.
          </p>
          <Link
            href="/login"
            className="w-full flex items-center justify-center gap-2 bg-charcoal hover:bg-[#2A2A2A] text-white py-4 rounded-xl text-[12px] font-bold tracking-[0.2em] uppercase transition-colors"
          >
            Go to Login
          </Link>
        </motion.div>
      )}
    </motion.div>
  );
}

export default function ResetPasswordPage() {
  return (
    <main className="min-h-screen bg-[#F5F3EE] flex flex-col items-center justify-center p-6 selection:bg-[#B78B5A] selection:text-white relative">
      <Link href="/login" className="absolute top-8 left-8 md:top-12 md:left-12 flex items-center gap-2 text-[#867C7D] hover:text-[#B78B5A] transition-colors text-[11px] font-bold tracking-[0.2em] uppercase z-10">
        <ArrowLeft size={16} />
        Back to Login
      </Link>

      <Suspense fallback={
        <div className="w-full max-w-md bg-white rounded-[24px] shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-charcoal/5 p-10 md:p-12 text-center">
          <Loader2 size={32} className="animate-spin text-[#B78B5A] mx-auto" />
          <p className="text-[#867C7D] text-sm mt-4">Loading...</p>
        </div>
      }>
        <ResetPasswordForm />
      </Suspense>
    </main>
  );
}
