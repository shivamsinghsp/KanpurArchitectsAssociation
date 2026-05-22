"use client";

import React, { useEffect, Suspense } from 'react';
import { signIn, useSession } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

function LoginContent() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/';

  useEffect(() => {
    if (status === 'authenticated') {
      router.push(callbackUrl);
    }
  }, [status, router, callbackUrl]);

  return (
    <>
      <Link href="/" className="absolute top-8 left-8 md:top-12 md:left-12 flex items-center gap-2 text-[#867C7D] hover:text-[#B78B5A] transition-colors text-[11px] font-bold tracking-[0.2em] uppercase">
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

        <h1 className="font-display text-3xl text-charcoal mb-3">Welcome Back</h1>
        <p className="text-[#867C7D] text-sm mb-10 leading-relaxed">
          Sign in to access exclusive content, events, and membership features.
        </p>

        <button
          onClick={() => signIn('google', { callbackUrl })}
          disabled={status === 'loading'}
          className="w-full flex items-center justify-center gap-4 bg-white border border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-3.5 px-6 rounded-xl transition-all shadow-sm disabled:opacity-50"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.56 12.25C22.56 11.47 22.49 10.72 22.36 10H12V14.26H17.92C17.67 15.63 16.89 16.78 15.72 17.57V20.34H19.29C21.37 18.42 22.56 15.6 22.56 12.25Z" fill="#4285F4"/>
            <path d="M12 23C14.97 23 17.46 22.02 19.29 20.34L15.72 17.57C14.73 18.23 13.48 18.63 12 18.63C9.13 18.63 6.7 16.69 5.82 14.1H2.13V16.96C3.96 20.59 7.68 23 12 23Z" fill="#34A853"/>
            <path d="M5.82 14.1C5.59 13.44 5.46 12.73 5.46 12C5.46 11.27 5.59 10.56 5.82 9.9V7.04H2.13C1.37 8.56 0.94 10.23 0.94 12C0.94 13.77 1.37 15.44 2.13 16.96L5.82 14.1Z" fill="#FBBC05"/>
            <path d="M12 5.38C13.62 5.38 15.07 5.94 16.21 7.02L19.36 3.87C17.45 2.09 14.97 1 12 1C7.68 1 3.96 3.41 2.13 7.04L5.82 9.9C6.7 7.31 9.13 5.38 12 5.38Z" fill="#EA4335"/>
          </svg>
          {status === 'loading' ? 'Loading...' : 'Continue with Google'}
        </button>
      </motion.div>
    </>
  );
}

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#F5F3EE] flex flex-col items-center justify-center p-6 selection:bg-[#B78B5A] selection:text-white">
      <Suspense fallback={<div className="text-charcoal font-bold tracking-widest uppercase">Loading...</div>}>
        <LoginContent />
      </Suspense>
    </main>
  );
}
