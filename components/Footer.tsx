"use client";

import React from "react";
import {
  Award,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import {
  buildMailtoUrl,
  CONTACT_EMAIL,
  HERO_WHATSAPP_URL,
  PHONE_DISPLAY,
  PHONE_TEL_URL,
} from "@/data/products";

const CERTIFICATIONS = [
  { code: "IEC", subtitle: "DGFT Registered Exporter" },
  { code: "EPCH Member", subtitle: "Handicrafts Council India" },
  { code: "ISO 9001", subtitle: "Certified Quality System" },
];

export function Footer() {
  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const footerEmailHref = buildMailtoUrl(
    "B2B Export Inquiry - Kashiwal Brass Exports",
    "Hi Kashiwal Exports,\n\nI would like to inquire about wholesale pricing and export documentation."
  );

  return (
    <>
      <footer className="border-t border-[#B45309]/25 bg-[#1C1917] text-[#FAF9F6]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Brand & Contact Info */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D97706]/50 bg-[#B45309]/20 text-[#D97706]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-lg font-semibold tracking-[0.14em] text-white">
                    KASHIWAL EXPORTS
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#D97706]">
                    Kashiwal Brass &amp; Home Decor Exports
                  </p>
                </div>
              </div>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#FAF9F6]/75">
                Direct manufacturer and global B2B exporter of handcrafted
                brass lighting, indoor planters, heirloom tableware, and
                architectural decor from Moradabad, India.
              </p>

              <div className="mt-5 space-y-2.5 text-sm text-[#FAF9F6]/85">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]"
                    aria-hidden="true"
                  />
                  <span>
                    Lakri Fazalpur Industrial Area, Moradabad, UP 244001, India
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#D97706]"
                    aria-hidden="true"
                  />
                  <a
                    href={PHONE_TEL_URL}
                    className="transition-colors hover:text-[#D97706]"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>

                <div className="flex items-center gap-2.5">
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#D97706]"
                    aria-hidden="true"
                  />
                  <a
                    href={footerEmailHref}
                    className="transition-colors hover:text-[#D97706]"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>

                <div className="flex items-center gap-2.5">
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-[#D97706]"
                    aria-hidden="true"
                  />
                  <a
                    href={HERO_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#D97706]"
                  >
                    WhatsApp Export Desk ({PHONE_DISPLAY})
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97706]">
                Catalogue Sections
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#FAF9F6]/80">
                <li>
                  <a
                    href="#home"
                    onClick={(e) => scrollToSection(e, "home")}
                    className="transition-colors hover:text-[#D97706]"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#collections"
                    onClick={(e) => scrollToSection(e, "collections")}
                    className="transition-colors hover:text-[#D97706]"
                  >
                    Product Collections
                  </a>
                </li>
                <li>
                  <a
                    href="#why-us"
                    onClick={(e) => scrollToSection(e, "why-us")}
                    className="transition-colors hover:text-[#D97706]"
                  >
                    Manufacturing Strength
                  </a>
                </li>
                <li>
                  <a
                    href="#export-process"
                    onClick={(e) => scrollToSection(e, "export-process")}
                    className="transition-colors hover:text-[#D97706]"
                  >
                    3-Step Export Process
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => scrollToSection(e, "contact")}
                    className="transition-colors hover:text-[#D97706]"
                  >
                    B2B Inquiry Desk
                  </a>
                </li>
              </ul>
            </div>

            {/* Export Certifications */}
            <div className="lg:col-span-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97706]">
                Export Certifications &amp; Trade Compliance
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.code}
                    className="flex items-center gap-3 rounded-xl border border-[#FAF9F6]/15 bg-white/5 px-4 py-3"
                  >
                    <ShieldCheck
                      className="h-5 w-5 shrink-0 text-[#D97706]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {cert.code}
                      </p>
                      <p className="text-xs text-[#FAF9F6]/65">
                        {cert.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#FAF9F6]/15 pt-7 text-xs text-[#FAF9F6]/60 sm:flex-row">
            <p>
              &copy; 2026 Kashiwal Brass &amp; Home Decor Exports. All rights
              reserved.
            </p>
            <p>FOB Ports: Mundra • Nhava Sheva (JNPT) • New Delhi IGI</p>
          </div>
        </div>
      </footer>

      {/* Floating Bottom-Right WhatsApp Chat Button */}
      <a
        href={HERO_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Kashiwal Exports on WhatsApp"
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#B45309] px-4 py-3 text-sm font-semibold text-white shadow-xl ring-2 ring-[#FAF9F6] transition-all hover:scale-105 hover:bg-[#D97706] focus:outline-none focus:ring-4 focus:ring-[#D97706]/40"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp Export Desk</span>
      </a>
    </>
  );
}
