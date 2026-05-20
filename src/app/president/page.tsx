"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { BrandSlider } from '@/components/home/BrandSlider';

export default function PresidentPage() {
  return (
    <main className="min-h-screen bg-ivory pt-36 pb-20">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        
        {/* Back Link */}
        <div className="mb-12">
          <Link href="/" className="inline-flex items-center gap-2 text-[#867C7D] hover:text-[#B78B5A] transition-colors text-[11px] font-bold tracking-[0.2em] uppercase">
            <ChevronLeft size={16} />
            Back to Home
          </Link>
        </div>

        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-[45%]"
          >
            <div className="relative w-full aspect-[4/5] rounded-[24px] overflow-hidden shadow-2xl border border-charcoal/10">
              <Image
                src="/OIP.jpg"
                alt="Ar. Anil Kumar Verma"
                fill
                className="object-cover object-top"
                priority
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-[55%] flex flex-col justify-center"
          >
            <p className="text-[#B78B5A] text-[12px] font-bold tracking-[0.3em] uppercase mb-4">
              President
            </p>
            <h1 className="font-display text-[48px] md:text-[64px] leading-[1.05] uppercase text-charcoal tracking-wide mb-8">
              Ar. Anil Kumar Verma
            </h1>
            
            <div className="space-y-6 text-[#867C7D] text-[15px] md:text-[16px] leading-[1.8] font-light">
              <p>
                Ar. Anil Kumar Verma is a distinguished architect with over three decades of experience in shaping the urban landscape of Kanpur and beyond. As the President of the Kanpur Architects Association, he has been a pivotal force in advocating for sustainable design, ethical practices, and professional excellence within the architectural community.
              </p>
              <p>
                His visionary approach goes beyond creating aesthetically pleasing structures; it encompasses a deep understanding of cultural heritage, environmental sustainability, and functional efficiency. Under his leadership, the association has launched numerous initiatives aimed at bridging the gap between academia and industry.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Vision & Mission */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-[32px] p-10 md:p-16 shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-charcoal/5 mb-24"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <h2 className="font-display text-[28px] uppercase text-charcoal tracking-wider mb-6 border-b border-charcoal/10 pb-4">
                Vision
              </h2>
              <p className="text-[#867C7D] leading-[1.8] font-light">
                To establish Kanpur as a beacon of modern, sustainable architectural brilliance while meticulously preserving its rich historical legacy. Our vision is to cultivate a thriving community of professionals who lead with innovation and integrity.
              </p>
            </div>
            <div>
              <h2 className="font-display text-[28px] uppercase text-charcoal tracking-wider mb-6 border-b border-charcoal/10 pb-4">
                Mission
              </h2>
              <ul className="space-y-4 text-[#867C7D] leading-[1.6] font-light list-disc pl-5 marker:text-[#B78B5A]">
                <li>Elevate the standards of architectural practice across the region.</li>
                <li>Foster continuous learning and collaboration among members.</li>
                <li>Advocate for sustainable and inclusive urban development policies.</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Brand Slider */}
      <div className="mt-12">
        <BrandSlider />
      </div>
    </main>
  );
}
