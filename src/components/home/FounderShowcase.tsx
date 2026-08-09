"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

type FounderRecord = {
  id?: string;
  _id?: string;
  name: string;
  designation?: string;
  image?: string;
  slot?: number;
};

export function FounderShowcase({ founders }: { founders: FounderRecord[] }) {
  const members = (founders || [])
    .filter((f) => f?.name && f?.image)
    .slice(0, 3);

  if (members.length === 0) {
    return null;
  }

  const count = members.length;
  const layoutClass =
    count === 1
      ? "flex justify-center"
      : count === 2
        ? "flex flex-col sm:flex-row justify-center items-stretch gap-6 md:gap-8"
        : "grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-6";

  const cardWidthClass =
    count === 1
      ? "w-full max-w-[360px] md:max-w-[400px]"
      : count === 2
        ? "w-full sm:w-[min(100%,340px)] md:w-[min(100%,380px)]"
        : "w-full";

  return (
    <section className="bg-beige w-full relative z-20 border-b border-charcoal/5 overflow-hidden">
      <div className="section-container pt-10 md:pt-14 pb-6 md:pb-8 relative z-10">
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
              Masterminds behind the Kanpur Architect Association, bringing decades of unparalleled
              expertise to shape the skyline and foster a legacy of architectural excellence.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="section-container pb-12 md:pb-16 lg:pb-20">
        <div className={layoutClass}>
          {members.map((founder, index) => (
            <motion.article
              key={founder.id || founder._id || `${founder.name}-${index}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className={`group ${cardWidthClass} bg-white rounded-[20px] overflow-hidden border border-charcoal/5 shadow-sm hover:shadow-xl transition-shadow duration-500 flex flex-col`}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-charcoal">
                <Image
                  src={founder.image!}
                  alt={founder.name}
                  fill
                  sizes={
                    count === 1
                      ? "(max-width: 768px) 100vw, 400px"
                      : count === 2
                        ? "(max-width: 768px) 100vw, 380px"
                        : "(max-width: 768px) 100vw, 33vw"
                  }
                  className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                />
              </div>
              <div className="p-5 md:p-6 text-center">
                <p className="text-bronze text-[10px] md:text-[11px] font-bold tracking-[0.25em] uppercase mb-2">
                  {founder.designation}
                </p>
                <h3 className="font-display text-[20px] md:text-[24px] uppercase text-charcoal tracking-wide leading-tight">
                  {founder.name}
                </h3>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
