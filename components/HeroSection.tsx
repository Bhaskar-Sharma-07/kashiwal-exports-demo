"use client";

import React from "react";
import { ArrowDownRight, Award, Globe2, MessageCircle, ShieldCheck } from "lucide-react";
import { HERO_IMAGE_URL, HERO_WHATSAPP_URL } from "@/data/products";
import { SafeImage } from "@/components/SafeImage";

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
      className="relative overflow-hidden border-b border-[#B45309]/15 bg-[#FAF9F6]"
    >
      {/* Subtle warm radial brass ambient accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#D97706]/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        {/* Left Copy Column */}
        <div className="lg:col-span-7">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#B45309]/30 bg-[#F3EFE6] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
            <Award className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Direct Factory Exporter • Moradabad, India</span>
          </div>

          <h1 className="font-display text-3xl font-semibold leading-[1.14] tracking-tight text-[#1C1917] sm:text-5xl lg:text-[3.25rem]">
            Handcrafted Brass &amp; Artisanal Home Decor from Moradabad to the
            World
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#1C1917]/80 sm:text-lg">
            ISO-certified manufacturer &amp; global exporter of luxury lighting,
            planters, tableware, and architectural hardware for international
            retailers and hospitality brands.
          </p>

          {/* Dual CTA Buttons */}
          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={scrollToCatalogue}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#B45309] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#D97706] focus:outline-none focus:ring-2 focus:ring-[#D97706] focus:ring-offset-2 focus:ring-offset-[#FAF9F6] cursor-pointer"
            >
              <span>Explore Catalogue</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={HERO_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#1C1917]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#1C1917] shadow-xs transition-all hover:border-[#B45309] hover:text-[#B45309]"
            >
              <MessageCircle
                className="h-4 w-4 text-[#B45309]"
                aria-hidden="true"
              />
              <span>Inquire on WhatsApp</span>
            </a>
          </div>

          {/* B2B Trust Micro-Strip */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#1C1917]/10 pt-6 sm:grid-cols-3">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#1C1917]/80">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-[#B45309]"
                aria-hidden="true"
              />
              <span>ISO 9001 &amp; EPCH Registered</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#1C1917]/80">
              <Globe2
                className="h-4 w-4 shrink-0 text-[#B45309]"
                aria-hidden="true"
              />
              <span>FOB Mundra / Nhava Sheva / IGI</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#1C1917]/80">
              <Award
                className="h-4 w-4 shrink-0 text-[#B45309]"
                aria-hidden="true"
              />
              <span>OEM / ODM Private Label Ready</span>
            </div>
          </div>
        </div>

        {/* Right Hero Visual */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="overflow-hidden rounded-2xl border border-[#B45309]/25 bg-[#F3EFE6] shadow-xl">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <SafeImage
                  src={HERO_IMAGE_URL}
                  alt="Handcrafted spun-brass architectural pendant lighting engineered in Moradabad for global hospitality exports"
                  priority
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between border-t border-[#B45309]/15 bg-white px-5 py-3.5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B45309]">
                    Featured Export Line
                  </p>
                  <p className="text-sm font-semibold text-[#1C1917]">
                    Hospitality Brass Lighting &amp; Decor
                  </p>
                </div>
                <span className="rounded-md bg-[#F3EFE6] px-2.5 py-1 text-xs font-semibold text-[#B45309]">
                  2026 Series
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
