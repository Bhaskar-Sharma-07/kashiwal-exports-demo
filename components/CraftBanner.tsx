"use client";

import React, { useRef } from "react";
import { ArrowUpRight, Hammer } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { HERO_WHATSAPP_URL } from "@/data/products";
import { SafeImage } from "@/components/SafeImage";
import { Reveal } from "@/components/Reveal";

export function CraftBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-26, 26]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#171412] text-[#F6F1E7]"
    >
      <div className="mx-auto grid max-w-[90rem] grid-cols-1 items-center lg:min-h-[650px] lg:grid-cols-12">
        <motion.div
          className="relative min-h-[420px] overflow-hidden sm:min-h-[560px] lg:col-span-7 lg:min-h-[720px]"
          style={{ y: imageY }}
        >
          <div className="absolute inset-0 scale-[1.12]">
            <SafeImage
              src="https://images.unsplash.com/photo-1786840228836-137f4f9ad61c?auto=format&fit=crop&w=1800&q=85"
              alt="A hand-formed, polished brass vessel shaped by an artisan"
              className="h-full w-full object-cover object-center"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#171412]/55 via-transparent to-[#171412]/10" />
          <p className="absolute bottom-8 left-6 text-[10px] font-medium uppercase tracking-[0.24em] text-white/75 sm:left-10">
            MATERIAL STUDY 01 — HAND-RAISED BRASS
          </p>
        </motion.div>

        <Reveal className="relative z-10 px-6 py-16 sm:px-12 lg:col-span-5 lg:-ml-8 lg:px-0 lg:py-24">
          <div className="max-w-lg lg:pl-10">
            <div className="flex items-center gap-3 text-[#C59348]">
              <Hammer className="h-4 w-4" aria-hidden="true" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em]">
                Shaped by hand. Made to endure.
              </p>
            </div>
            <h2 className="mt-7 font-display text-4xl font-medium leading-[1.04] tracking-[-0.025em] sm:text-6xl">
              A quieter kind
              <br />
              of <span className="italic text-[#C59348]">brilliance.</span>
            </h2>
            <p className="mt-7 max-w-md text-sm leading-[1.9] text-[#F6F1E7]/70 sm:text-base">
              Every softened edge and living patina begins at the workbench.
              Our Moradabad atelier pairs generations of metal craft with
              export-ready precision—so each object arrives ready for its next
              chapter.
            </p>
            <a
              href={HERO_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex items-center gap-3 border-b border-[#C59348]/55 pb-2 text-xs font-semibold uppercase tracking-[0.17em] text-[#F6F1E7] transition-colors hover:text-[#C59348]"
            >
              Begin a trade conversation
              <ArrowUpRight className="h-4 w-4 text-[#C59348]" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
