import Link from "next/link";
import { FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 pt-20">
      <div className="bg-[#F5F0EB]/50 border border-[#867C7D]/10 p-10 md:p-16 rounded-[32px] max-w-2xl w-full text-center">
        <div className="w-20 h-20 bg-white shadow-sm text-[#B78B5A] rounded-full flex items-center justify-center mx-auto mb-8 border border-[#B78B5A]/20">
          <FileQuestion size={40} strokeWidth={1.5} />
        </div>
        
        <h2 className="text-4xl md:text-5xl font-display uppercase tracking-wide text-charcoal mb-4">
          Page <span className="text-[#B78B5A] italic">Not Found</span>
        </h2>
        
        <p className="text-[#867C7D] text-[15px] max-w-md mx-auto mb-10 font-light leading-relaxed">
          The architectural blueprint for this page seems to be missing. It may have been moved, deleted, or never existed in the first place.
        </p>
        
        <Link 
          href="/" 
          className="inline-flex items-center justify-center px-8 py-3 bg-charcoal text-white text-[11px] font-bold tracking-[2px] uppercase rounded-full hover:bg-[#867C7D] transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
        >
          Return to Homepage
        </Link>
      </div>
    </div>
  );
}
