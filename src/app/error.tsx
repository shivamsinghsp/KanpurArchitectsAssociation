"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertCircle } from "lucide-react";

export default function Error({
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
    <div className="min-h-[70vh] flex items-center justify-center px-4 pt-20">
      <div className="card-surface-lg p-10 max-w-lg w-full text-center border border-red-500/20">
        <div className="w-16 h-16 bg-red-500/10 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertCircle size={32} aria-hidden="true" />
        </div>
        <h1 className="text-3xl font-display font-bold text-charcoal mb-4">Page Error</h1>
        <p className="text-graphite mb-8 font-light leading-relaxed">
          We couldn&apos;t load this specific page. Please try again or return to the homepage.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => reset()}
            className="btn-pill-primary w-full sm:w-auto"
          >
            Try again
          </button>
          <Link href="/" className="btn-pill-accent w-full sm:w-auto text-center">
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
