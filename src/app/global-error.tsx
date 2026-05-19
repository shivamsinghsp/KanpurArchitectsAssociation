"use client";

import { useEffect } from "react";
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
      <body className="bg-ivory text-charcoal min-h-screen flex items-center justify-center">
        <div className="glass-panel p-10 rounded-3xl max-w-lg w-full text-center border-red-500/20">
          <div className="w-16 h-16 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle size={32} />
          </div>
          <h2 className="text-3xl font-display font-bold mb-4">Something went wrong!</h2>
          <p className="text-gray-500 mb-8">
            We apologize for the inconvenience. A critical error occurred while rendering this page.
          </p>
          <button
            onClick={() => reset()}
            className="px-8 py-3 bg-graphite text-white rounded-full font-bold hover:bg-charcoal transition-colors"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
