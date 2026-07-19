"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";

const ABOUT_IMAGES = ["/Bithoor ghat.jpeg", "/fhulbagh.jpeg"];

export function WelcomeSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reduceMotion || ABOUT_IMAGES.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % ABOUT_IMAGES.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [reduceMotion]);

  return (
    <section id="about-us" className="bg-ivory section-padding w-full">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="section-container"
      >
        <div className="card-surface-lg w-full overflow-hidden flex flex-col lg:flex-row relative">
          <div className="flex-1 p-10 md:p-16 lg:p-20 z-10 flex flex-col justify-center">
            <p className="label-caps-accent tracking-[0.25em] mb-6">About The Kanpur Architect Association</p>

            <div className="body-muted max-w-[600px] space-y-6">
              <p>
                The Kanpur Architect Association, established in 1984, is a distinguished professional body dedicated to the growth and advancement of architecture and urban development in Kanpur. Founded with the vision of bringing architects and design professionals onto a common platform, the association has consistently worked towards promoting architectural excellence, ethical practices, and sustainable development in the region.
              </p>
              <p>
                Over the years, the association has played an important role in encouraging professional collaboration, organizing seminars and design discussions, and supporting initiatives that preserve Kanpur&apos;s architectural identity while embracing modern development. Through its active community of professionals, the Kanpur Architect Association continues to inspire innovation, knowledge-sharing, and responsible architectural practices for a better urban future.
              </p>
            </div>
          </div>

          <div className="flex-1 relative w-full flex items-center justify-center p-6 md:p-8 bg-beige">
            <div className="relative w-full aspect-[4/3] max-w-[600px] rounded-3xl overflow-hidden hover:scale-[1.02] transition-transform duration-700 ease-in-out shadow-xl border border-charcoal/5 bg-charcoal">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={currentImageIndex}
                  initial={reduceMotion ? false : { opacity: 0, scale: 1.05 }}
                  animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 1.05 }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={ABOUT_IMAGES[currentImageIndex]}
                    alt="Kanpur Architecture"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10 mix-blend-multiply z-10 pointer-events-none" />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
