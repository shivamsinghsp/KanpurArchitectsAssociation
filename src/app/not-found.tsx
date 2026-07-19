import Link from "next/link";
import { FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 pt-20">
      <div className="card-surface-lg p-10 md:p-16 max-w-2xl w-full text-center">
        <div className="w-20 h-20 bg-white shadow-sm text-bronze rounded-full flex items-center justify-center mx-auto mb-8 border border-bronze/20">
          <FileQuestion size={40} strokeWidth={1.5} aria-hidden="true" />
        </div>

        <h1 className="text-4xl md:text-5xl font-display uppercase tracking-wide text-charcoal mb-4">
          Page <span className="text-bronze italic">Not Found</span>
        </h1>

        <p className="text-graphite text-[15px] max-w-md mx-auto mb-10 font-light leading-relaxed">
          The architectural blueprint for this page seems to be missing. It may have been moved, deleted, or never existed in the first place.
        </p>

        <Link href="/" className="btn-pill-primary">
          Return to Homepage
        </Link>
      </div>
    </div>
  );
}
