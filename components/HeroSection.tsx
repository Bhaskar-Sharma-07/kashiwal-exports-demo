"use client";

import React, { useRef } from "react";
import {
  ArrowDownRight,
  Award,
  BadgeCheck,
  Globe2,
  Hammer,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { HERO_IMAGE_URL, HERO_WHATSAPP_URL } from "@/data/products";
import { SafeImage } from "@/components/SafeImage";

const headlineEase = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  const scrollToCatalogue = () => {
    const target = document.getElementById("collections");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="gold-glow relative overflow-hidden border-b border-[#9A6728]/15 bg-[#F6F1E7]"
    >
      {/* Subtle warm radial brass ambient accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#C59348]/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-28">
        {/* Left Copy Column */}
        <motion.div
          className="lg:col-span-6 lg:pr-8"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: headlineEase }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#9A6728]/30 bg-[#ECE4D6] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#9A6728]">
            <Award className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Direct Factory Exporter • Moradabad, India</span>
          </div>

          <motion.h1
            className="font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-[#171412] sm:text-6xl lg:text-[4.65rem]"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: { staggerChildren: 0.075 },
              },
            }}
          >
            {[
              "Objects",
              "of",
              "lasting",
              "beauty,",
              "made",
              "in",
              "brass.",
            ].map((word) => (
              <React.Fragment key={word}>
                <span className="inline-block overflow-hidden align-bottom">
                  <motion.span
                    className={`inline-block ${
                      word === "lasting" || word === "beauty,"
                        ? "font-normal italic text-[#9A6728]"
                        : ""
                    }`}
                    variants={{
                      hidden: { y: "110%" },
                      visible: {
                        y: 0,
                        transition: {
                          duration: 0.85,
                          ease: headlineEase,
                        },
                      },
                    }}
                  >
                    {word}
                  </motion.span>
                </span>{" "}
              </React.Fragment>
            ))}
          </motion.h1>

          <p className="mt-7 max-w-xl text-base leading-[1.85] text-[#171412]/75 sm:text-lg">
            Hand-finished brass and considered home objects, shaped by the
            metalsmithing heritage of Moradabad for the world&apos;s most
            discerning interiors.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <motion.button
              type="button"
              onClick={scrollToCatalogue}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#9A6728] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#C59348] focus:outline-none focus:ring-2 focus:ring-[#C59348] focus:ring-offset-2 focus:ring-offset-[#F6F1E7] cursor-pointer"
            >
              <span>Explore Catalogue</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>

            <motion.a
              href={HERO_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#171412]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#171412] shadow-xs transition-all hover:border-[#9A6728] hover:text-[#9A6728]"
            >
              <MessageCircle
                className="h-4 w-4 text-[#9A6728]"
                aria-hidden="true"
              />
              <span>Inquire on WhatsApp</span>
            </motion.a>
          </div>

          {/* Craftsmanship credentials */}
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-[#171412]/10 pt-6 sm:grid-cols-4">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#171412]/80">
              <Hammer
                className="h-4 w-4 shrink-0 text-[#9A6728]"
                aria-hidden="true"
              />
              <span>Hand-Hammered</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#171412]/80">
              <BadgeCheck
                className="h-4 w-4 shrink-0 text-[#9A6728]"
                aria-hidden="true"
              />
              <span>Export Grade</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#171412]/80">
              <Sparkles
                className="h-4 w-4 shrink-0 text-[#9A6728]"
                aria-hidden="true"
              />
              <span>Custom Finish</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#171412]/80">
              <Globe2
                className="h-4 w-4 shrink-0 text-[#9A6728]"
                aria-hidden="true"
              />
              <span>Global Shipping</span>
            </div>
          </div>
        </motion.div>

        {/* Right Hero Visual */}
        <motion.div
          className="relative lg:col-span-6 lg:translate-y-8"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.25, ease: headlineEase, delay: 0.2 }}
        >
          <div className="relative mx-auto max-w-lg lg:max-w-none">
            <div className="absolute -inset-x-5 top-8 bottom-[-2rem] border border-[#9A6728]/25 sm:-inset-x-7" />
            <div className="luxury-border relative overflow-hidden bg-[#ECE4D6] shadow-[0_28px_90px_rgba(54,39,20,0.16)]">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <motion.div
                  className="h-full w-full"
                  style={{ y: imageY, scale: 1.1 }}
                >
                <SafeImage
                  src={HERO_IMAGE_URL}
                  alt="Handcrafted spun-brass architectural pendant lighting engineered in Moradabad for global hospitality exports"
                  priority
                  className="h-full w-full object-cover"
                />
                </motion.div>
              </div>
              <div className="flex items-center justify-between border-t border-[#9A6728]/15 bg-[#FDFBF7] px-5 py-3.5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A6728]">
                    Featured Export Line
                  </p>
                  <p className="text-sm font-semibold text-[#171412]">
                    A study in light, patina &amp; form
                  </p>
                </div>
                <span className="rounded-md bg-[#ECE4D6] px-2.5 py-1 text-xs font-semibold text-[#9A6728]">
                  2026 Series
                </span>
              </div>
            </div>
            <p className="mt-4 flex justify-between text-[10px] font-medium uppercase tracking-[0.2em] text-[#171412]/55">
              <span>Moradabad, India</span>
              <span>01 — The Atelier</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
