"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, Mail, Menu, MessageCircle, Phone, X } from "lucide-react";
import {
  buildMailtoUrl,
  CONTACT_EMAIL,
  HERO_WHATSAPP_URL,
  PHONE_DISPLAY,
  PHONE_TEL_URL,
} from "@/data/products";

interface NavbarProps {
  onOpenCatalogueModal: () => void;
}

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Collections", href: "#collections" },
  { label: "Why Us", href: "#why-us" },
  { label: "Export Process", href: "#export-process" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ onOpenCatalogueModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace("#", "");
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const headerMailHref = buildMailtoUrl(
    "B2B Export Inquiry - Kashiwal Brass Exports",
    "Hi Kashiwal Exports,\n\nI would like to inquire about wholesale pricing and your B2B export catalogue."
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#9A6728]/15 bg-[#F6F1E7]/95 backdrop-blur-md">
      {/* Slim Trade Contact Strip */}
      <div className="border-b border-[#9A6728]/20 bg-[#171412] text-[#F6F1E7]/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[11px] sm:px-6 lg:px-8">
          <span className="hidden font-medium tracking-wider text-[#F6F1E7]/75 sm:inline">
            ISO 9001 &amp; EPCH Certified Export Desk • Moradabad, India
          </span>
          <div className="flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-1 sm:w-auto sm:justify-end">
            <a
              href={PHONE_TEL_URL}
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#C59348]"
            >
              <Phone className="h-3 w-3 text-[#C59348]" aria-hidden="true" />
              <span>{PHONE_DISPLAY}</span>
            </a>
            <a
              href={headerMailHref}
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#C59348]"
            >
              <Mail className="h-3 w-3 text-[#C59348]" aria-hidden="true" />
              <span className="truncate">{CONTACT_EMAIL}</span>
            </a>
            <a
              href={HERO_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 font-medium text-[#C59348] transition-colors hover:text-white md:inline-flex"
            >
              <MessageCircle className="h-3 w-3" aria-hidden="true" />
              <span>WhatsApp Trade Line</span>
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, "#home")}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#9A6728]/35 bg-[#ECE4D6] text-[#9A6728] shadow-xs transition-colors group-hover:bg-[#9A6728] group-hover:text-white"
          >
            <svg
              viewBox="0 0 32 32"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
            >
              <circle cx="16" cy="16" r="11" />
              <path d="M16 5L19.5 12.5L27 16L19.5 19.5L16 27L12.5 19.5L5 16L12.5 12.5L16 5Z" />
              <circle cx="16" cy="16" r="2.2" fill="currentColor" />
            </svg>
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-base font-semibold tracking-[0.16em] text-[#171412] sm:text-lg">
              KASHIWAL EXPORTS
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#9A6728]">
              Moradabad • Brass &amp; Decor
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-sm font-medium text-[#171412]/80 transition-colors hover:text-[#9A6728]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <motion.button
            type="button"
            onClick={onOpenCatalogueModal}
            whileTap={{ scale: 0.97 }}
            className="hidden items-center gap-2 rounded-lg bg-[#9A6728] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#C59348] focus:outline-none focus:ring-2 focus:ring-[#C59348] focus:ring-offset-2 focus:ring-offset-[#F6F1E7] sm:inline-flex cursor-pointer"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Catalogue</span>
          </motion.button>

          <motion.button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            whileTap={{ scale: 0.97 }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#171412]/15 bg-white text-[#171412] transition-colors hover:border-[#9A6728] hover:text-[#9A6728] lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#9A6728]/15 bg-[#F6F1E7] px-4 py-5 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#171412] transition-colors hover:bg-[#ECE4D6] hover:text-[#9A6728]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 space-y-2 border-t border-[#171412]/10 pt-4 text-xs text-[#171412]/80">
            <a
              href={PHONE_TEL_URL}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-2 font-medium hover:bg-[#ECE4D6] hover:text-[#9A6728]"
            >
              <Phone className="h-3.5 w-3.5 text-[#9A6728]" aria-hidden="true" />
              <span>Call Export Desk: {PHONE_DISPLAY}</span>
            </a>
            <a
              href={headerMailHref}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-2 font-medium hover:bg-[#ECE4D6] hover:text-[#9A6728]"
            >
              <Mail className="h-3.5 w-3.5 text-[#9A6728]" aria-hidden="true" />
              <span>{CONTACT_EMAIL}</span>
            </a>
          </div>

          <div className="mt-3 pt-1">
            <motion.button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCatalogueModal();
              }}
              whileTap={{ scale: 0.97 }}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#9A6728] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#C59348] cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Catalogue</span>
            </motion.button>
          </div>
        </div>
      )}
    </header>
  );
}
