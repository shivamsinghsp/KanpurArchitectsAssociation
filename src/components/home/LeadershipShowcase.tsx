"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const leaders = [
  {
    name: "Ar. Anil Kumar Verma",
    designation: "President",
    image: "/Anil Kumar Verma.jpg.jpeg",
    quote:
      "Architecture and Town Planning has always been practiced by human beings in all parts of the world since ancient times. Monuments like Taj Mahal",
    href: "/president",
  },
  {
    name: "Ar. Dhirendra K. Mishra",
    designation: "General Secretary",
    image: "/Dhirendra Kumar Mishra.jpeg",
    quote:
      "Architects play a vital role in shaping up the society through their endeavour in practising architecture, interior and landscape. They are in endless quest",
    href: "/general-secretary",
  },
];

export function LeadershipShowcase() {
  return (
    <section id="leadership" className="bg-ivory section-padding-sm w-full">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 md:mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <span className="w-8 h-px bg-bronze" />
            <p className="label-caps-accent tracking-[3px]">Association Leadership</p>
            <span className="w-8 h-px bg-bronze" />
          </div>
          <h2 className="font-display text-[32px] md:text-[44px] leading-[1.1] uppercase text-charcoal tracking-wide">
            Our <span className="display-accent">Visionaries</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {leaders.map((leader, index) => (
            <motion.div
              key={leader.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="h-full"
            >
              <Link
                href={leader.href}
                prefetch={false}
                className="group block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 focus-visible:ring-offset-2 rounded-[24px]"
              >
                <div className="card-surface group-hover:shadow-[0_16px_60px_rgba(0,0,0,0.08)] transition-all duration-500 flex flex-col h-full p-7 md:p-8 lg:p-10 rounded-[24px]">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6 mb-8">
                    <div className="relative w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden shadow-sm shrink-0 border-4 border-beige group-hover:border-bronze/20 transition-colors duration-500">
                      <Image
                        src={leader.image}
                        alt={leader.name}
                        fill
                        sizes="112px"
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="flex flex-col">
                      <h3 className="font-display text-[22px] md:text-[26px] uppercase text-charcoal tracking-wide leading-tight mb-2">
                        {leader.name}
                      </h3>
                      <span className="inline-flex self-start px-4 py-1.5 bg-bronze/10 text-bronze text-[10px] font-bold tracking-[0.2em] uppercase rounded-full border border-bronze/20">
                        {leader.designation}
                      </span>
                    </div>
                  </div>

                  <blockquote className="relative flex-grow text-graphite text-[15px] md:text-base leading-relaxed font-light pl-6 border-l-2 border-bronze/40">
                    <span className="text-bronze/20 font-display text-[40px] absolute -top-3 -left-2 leading-none" aria-hidden="true">&ldquo;</span>
                    {leader.quote}......{" "}
                    <span className="text-bronze-accessible font-medium group-hover:text-charcoal transition-colors duration-300">See more</span>
                  </blockquote>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
