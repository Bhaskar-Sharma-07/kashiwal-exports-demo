"use client";

import React, { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";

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

  return (
    <header className="sticky top-0 z-40 border-b border-[#B45309]/15 bg-[#FAF9F6]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, "#home")}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#B45309]/35 bg-[#F3EFE6] text-[#B45309] shadow-xs transition-colors group-hover:bg-[#B45309] group-hover:text-white"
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
            <span className="font-display text-base font-semibold tracking-[0.16em] text-[#1C1917] sm:text-lg">
              KASHIWAL EXPORTS
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#B45309]">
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
              className="text-sm font-medium text-[#1C1917]/80 transition-colors hover:text-[#B45309]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenCatalogueModal}
            className="hidden items-center gap-2 rounded-lg bg-[#B45309] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#D97706] focus:outline-none focus:ring-2 focus:ring-[#D97706] focus:ring-offset-2 focus:ring-offset-[#FAF9F6] sm:inline-flex cursor-pointer"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Catalogue</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1C1917]/15 bg-white text-[#1C1917] transition-colors hover:border-[#B45309] hover:text-[#B45309] lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#B45309]/15 bg-[#FAF9F6] px-4 py-5 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#1C1917] transition-colors hover:bg-[#F3EFE6] hover:text-[#B45309]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 border-t border-[#1C1917]/10 pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCatalogueModal();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#B45309] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#D97706] cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Catalogue</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
