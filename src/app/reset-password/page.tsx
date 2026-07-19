"use client";

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2, Lock, CheckCircle, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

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
      className="auth-card"
    >
      <div className="flex justify-center mb-8">
        <div className="relative w-20 h-20">
          <Image src="/Logo.png" alt="Logo" fill className="object-contain" sizes="80px" />
        </div>
      </div>

      {!isSuccess ? (
        <>
          <h1 className="font-display text-3xl text-charcoal mb-3">Reset Password</h1>
          <p className="text-graphite text-sm mb-10 leading-relaxed">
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
              <p className="text-graphite text-sm mb-6">This reset link is invalid or has expired.</p>
              <Link href="/forgot-password" className="inline-flex auth-submit max-w-xs mx-auto">
                Request New Link
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 text-left">
              <div>
                <label htmlFor="new-password" className="input-label">New Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock size={18} className="text-rose" />
                  </div>
                  <input
                    id="new-password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    minLength={6}
                    className="input-field pl-12 shadow-inner shadow-black/5 focus-visible:bg-white"
                  />
                </div>
                <p className="text-[10px] text-rose mt-1.5 ml-1">Minimum 6 characters</p>
              </div>

              <div>
                <label htmlFor="confirm-password" className="input-label">Confirm Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock size={18} className="text-rose" />
                  </div>
                  <input
                    id="confirm-password"
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    minLength={6}
                    className="input-field pl-12 shadow-inner shadow-black/5 focus-visible:bg-white"
                  />
                </div>
              </div>

              <button type="submit" disabled={isLoading} className="auth-submit">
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
          <p className="text-graphite text-sm leading-relaxed mb-8">
            Your password has been successfully reset. You can now log in with your new password.
          </p>
          <Link href="/login" className="auth-submit">
            Go to Login
          </Link>
        </motion.div>
      )}
    </motion.div>
  );
}

export default function ResetPasswordPage() {
  return (
    <main className="auth-shell">
      <Link href="/login" className="auth-back-link">
        <ArrowLeft size={16} />
        Back to Login
      </Link>

      <Suspense fallback={
        <div className="auth-card">
          <Loader2 size={32} className="animate-spin text-bronze mx-auto" />
          <p className="text-graphite text-sm mt-4">Loading...</p>
        </div>
      }>
        <ResetPasswordForm />
      </Suspense>
    </main>
  );
}
