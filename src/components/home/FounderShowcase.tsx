"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

type FounderRecord = {
  _id: string;
  name: string;
  designation?: string;
  image?: string;
};

export function FounderShowcase({ founders }: { founders: FounderRecord[] }) {
  const displayFounders = founders && founders.length > 0 ? founders : [
    {
      _id: "mock1",
      name: "Ar. Anil Kumar Verma",
      designation: "Founder & Chairman",
      image: "/Anil Kumar Verma.jpg.jpeg",
    },
    {
      _id: "mock2",
      name: "Ar. Dhirendra K. Mishra",
      designation: "Co-Founder",
      image: "/Dhirendra Kumar Mishra.jpeg",
    }
  ];

  return (
    <section className="bg-beige w-full relative z-20 border-b border-charcoal/5 overflow-hidden flex flex-col min-h-0 md:min-h-[85vh]">

      <div className="section-container pt-10 md:pt-14 pb-6 md:pb-8 relative z-10 flex-none">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-4 mb-3 md:mb-4">
              <span className="w-10 md:w-12 h-px bg-bronze"></span>
              <p className="label-caps-accent text-[9px] md:text-[11px] tracking-[0.3em]">
                Core Leadership
              </p>
            </div>
            <h2 className="font-display text-[32px] md:text-[48px] lg:text-[56px] leading-[1.05] uppercase text-charcoal tracking-tight">
              Founding <br className="hidden md:block" />
              <span className="text-bronze font-light italic md:pr-4"> Visionaries</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="md:max-w-lg border-l border-charcoal/10 pl-4 md:pl-6 mb-1 md:mb-2"
          >
            <p className="text-graphite text-[12px] md:text-[14px] leading-relaxed font-light">
              Masterminds behind the Kanpur Architect Association, bringing decades of unparalleled expertise to shape the skyline and foster a legacy of architectural excellence.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="w-full grid grid-cols-1 md:grid-cols-2 flex-1 min-h-[50vh] md:min-h-[60vh]">
        {displayFounders.map((founder, index) => (
          <motion.div
            key={founder._id.toString()}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="group relative w-full h-full min-h-[320px] overflow-hidden bg-charcoal"
          >
            <Image
              src={founder.image || '/Logo.png'}
              alt={founder.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-[1.05] transition-all duration-[1.5s] ease-[0.16,1,0.3,1]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent opacity-90 group-hover:opacity-75 transition-opacity duration-1000"></div>

            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 lg:p-16 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-[0.16,1,0.3,1]">
              <div>
                <p className="text-bronze-light text-[10px] md:text-[12px] font-bold tracking-[0.3em] uppercase mb-3 opacity-80 group-hover:opacity-100 transition-opacity duration-700">
                  {founder.designation}
                </p>
                <h3 className="font-display text-[28px] md:text-[40px] lg:text-[48px] uppercase text-white tracking-wide leading-[1.05] mb-4">
                  {founder.name}
                </h3>
                <div className="w-12 h-0.5 bg-white/20 group-hover:w-24 group-hover:bg-bronze transition-all duration-1000 ease-[0.16,1,0.3,1]"></div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
}
