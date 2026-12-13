"use client";

import React from "react";
import {
  ArrowDownRight,
  Award,
  BadgeCheck,
  Globe2,
  Hammer,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { HERO_IMAGE_URL, HERO_WHATSAPP_URL } from "@/data/products";
import { SafeImage } from "@/components/SafeImage";

const headlineEase = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const scrollToCatalogue = () => {
    const target = document.getElementById("collections");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      className="gold-glow relative overflow-hidden border-b border-[#9E6B2B]/15 bg-[#F7F3EC]"
    >
      {/* Subtle warm radial brass ambient accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#B8863B]/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        {/* Left Copy Column */}
        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: headlineEase }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#9E6B2B]/30 bg-[#EDE6DA] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#9E6B2B]">
            <Award className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Direct Factory Exporter • Moradabad, India</span>
          </div>

          <motion.h1
            className="font-display text-3xl font-semibold leading-[1.14] tracking-tight text-[#1A1715] sm:text-5xl lg:text-[3.25rem]"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: { staggerChildren: 0.075 },
              },
            }}
          >
            {[
              "Handcrafted",
              "Brass",
              "&",
              "Artisanal",
              "Home",
              "Decor",
              "from",
              "Moradabad",
              "to",
              "the",
              "World",
            ].map((word) => (
              <React.Fragment key={word}>
                <span className="inline-block overflow-hidden align-bottom">
                  <motion.span
                    className={`inline-block ${
                      word === "Artisanal" ? "font-normal italic text-[#9E6B2B]" : ""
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

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#1A1715]/80 sm:text-lg">
            ISO-certified manufacturer &amp; global exporter of luxury lighting,
            planters, tableware, and architectural hardware for international
            retailers and hospitality brands.
          </p>

          {/* Dual CTA Buttons */}
          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <motion.button
              type="button"
              onClick={scrollToCatalogue}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#9E6B2B] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#B8863B] focus:outline-none focus:ring-2 focus:ring-[#B8863B] focus:ring-offset-2 focus:ring-offset-[#F7F3EC] cursor-pointer"
            >
              <span>Explore Catalogue</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>

            <motion.a
              href={HERO_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#1A1715]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#1A1715] shadow-xs transition-all hover:border-[#9E6B2B] hover:text-[#9E6B2B]"
            >
              <MessageCircle
                className="h-4 w-4 text-[#9E6B2B]"
                aria-hidden="true"
              />
              <span>Inquire on WhatsApp</span>
            </motion.a>
          </div>

          {/* Craftsmanship credentials */}
          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#1A1715]/10 pt-6 sm:grid-cols-4">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#1A1715]/80">
              <Hammer
                className="h-4 w-4 shrink-0 text-[#9E6B2B]"
                aria-hidden="true"
              />
              <span>Hand-Hammered</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#1A1715]/80">
              <BadgeCheck
                className="h-4 w-4 shrink-0 text-[#9E6B2B]"
                aria-hidden="true"
              />
              <span>Export Grade</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#1A1715]/80">
              <Sparkles
                className="h-4 w-4 shrink-0 text-[#9E6B2B]"
                aria-hidden="true"
              />
              <span>Custom Finish</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#1A1715]/80">
              <Globe2
                className="h-4 w-4 shrink-0 text-[#9E6B2B]"
                aria-hidden="true"
              />
              <span>Global Shipping</span>
            </div>
          </div>
        </motion.div>

        {/* Right Hero Visual */}
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.25, ease: headlineEase, delay: 0.2 }}
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="luxury-border overflow-hidden rounded-2xl bg-[#EDE6DA] shadow-xl">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <SafeImage
                  src={HERO_IMAGE_URL}
                  alt="Handcrafted spun-brass architectural pendant lighting engineered in Moradabad for global hospitality exports"
                  priority
                  className="h-full w-full object-cover transition-transform duration-[1200ms] hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between border-t border-[#9E6B2B]/15 bg-[#FDFBF7] px-5 py-3.5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9E6B2B]">
                    Featured Export Line
                  </p>
                  <p className="text-sm font-semibold text-[#1A1715]">
                    Hospitality Brass Lighting &amp; Decor
                  </p>
                </div>
                <span className="rounded-md bg-[#EDE6DA] px-2.5 py-1 text-xs font-semibold text-[#9E6B2B]">
                  2026 Series
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
