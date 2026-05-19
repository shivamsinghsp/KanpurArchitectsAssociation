"use client";

import React, { useEffect, useRef } from "react";
import { useInView, animate } from "framer-motion";

function Counter({ from, to, duration, suffix = "" }: { from: number, to: number, duration: number, suffix?: string }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView) {
      const node = nodeRef.current;
      if (node) {
        const controls = animate(from, to, {
          duration: duration,
          ease: "easeOut",
          onUpdate(value) {
            node.textContent = Math.round(value).toString() + suffix;
          }
        });
        return () => controls.stop();
      }
    }
  }, [from, to, duration, inView, suffix]);

  return <span ref={nodeRef}>{from}{suffix}</span>;
}

const stats = [
  { value: 150, label: "Verified Architects", suffix: "" },
  { value: 500, label: "Completed Projects", suffix: "" },
  { value: 50, label: "Events Hosted", suffix: "" },
  { value: 10, label: "Monthly Visitors", suffix: "K" },
];

export function StatsSection() {
  return (
    <section className="bg-[#1e1e1e] py-16 px-6">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center divide-y md:divide-y-0 md:divide-x divide-white/5 border-y border-white/5 py-12">
        {stats.map((stat, index) => (
          <div key={index} className="flex-1 w-full flex flex-col items-center justify-center py-8 md:py-0">
            <div className="flex items-baseline font-['Bruno_Ace_SC',sans-serif] text-[56px] text-[#F5F3EE] mb-2 tracking-wide leading-none">
              <Counter from={0} to={stat.value} duration={2.5} suffix={stat.suffix} />
              <span className="text-[#C7D84F] ml-1">+</span>
            </div>
            <p className="text-[10px] text-[#7A7A7A] tracking-[3px] uppercase font-bold mt-2">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
