"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertCircle } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="bg-ivory text-charcoal min-h-screen flex items-center justify-center px-4">
        <div className="card-surface-lg p-10 max-w-lg w-full text-center border border-red-500/20">
          <div className="w-16 h-16 bg-red-500/10 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle size={32} aria-hidden="true" />
          </div>
          <h1 className="text-3xl font-display font-bold mb-4">Something went wrong</h1>
          <p className="text-graphite mb-8 font-light leading-relaxed">
            We apologize for the inconvenience. A critical error occurred while rendering this page.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex items-center justify-center rounded-full px-8 py-3 text-[11px] font-bold tracking-[0.15em] uppercase transition-all duration-300 bg-charcoal text-white hover:bg-graphite shadow-md w-full sm:w-auto"
            >
              Try again
            </button>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full px-8 py-3 text-[11px] font-bold tracking-[0.15em] uppercase transition-all duration-300 bg-bronze text-white hover:bg-bronze/90 shadow-md w-full sm:w-auto"
            >
              Return Home
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
