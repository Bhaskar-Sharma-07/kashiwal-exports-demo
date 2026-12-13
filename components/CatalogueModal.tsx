"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Download, FileSpreadsheet, Mail, X } from "lucide-react";
import { buildMailtoUrl, buildWhatsAppUrl, CONTACT_EMAIL } from "@/data/products";

interface CatalogueModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CatalogueModal({ isOpen, onClose }: CatalogueModalProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [contact, setContact] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resetAndClose = () => {
    setSubmitted(false);
    setError("");
    setName("");
    setCompany("");
    setContact("");
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !company.trim() || !contact.trim()) {
      setError("Please fill in your name, company name, and email or WhatsApp.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const catalogueRequestMessage = `Hi Kashiwal Exports, I am ${name} from ${company}. I just requested your B2B catalogue (${contact}). Please share the PDF on WhatsApp.`;
  const catalogueEmailHref = buildMailtoUrl(
    `B2B Catalogue Request — ${company}`,
    `Hi Kashiwal Exports,\n\nI am ${name} from ${company} (${contact}). Please send me the 2026–2027 Wholesale B2B Export Catalogue & FOB Price List.\n\nThank you.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="catalogue-modal-title"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl border border-[#B45309]/25 bg-[#FAF9F6] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close catalogue modal"
          className="absolute top-4 right-4 rounded-full p-2 text-[#1C1917]/60 transition-colors hover:bg-[#F3EFE6] hover:text-[#1C1917] cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {!submitted ? (
          <>
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#B45309]/10 text-[#B45309]">
                <FileSpreadsheet className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
                  2026–2027 Wholesale Edition
                </p>
                <h2
                  id="catalogue-modal-title"
                  className="font-display text-2xl font-semibold text-[#1C1917]"
                >
                  Download B2B Export Catalogue
                </h2>
              </div>
            </div>

            <p className="mb-6 text-sm leading-relaxed text-[#1C1917]/75">
              Receive our 64-page PDF lookbook with FOB Moradabad / Nhava Sheva
              tier pricing, carton CBM specs, and MOQ sheets for 240+ artisanal
              brass SKUs. Direct inquiries:{" "}
              <a
                href={buildMailtoUrl("B2B Export Catalogue Inquiry")}
                className="font-medium text-[#B45309] underline-offset-2 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="cat-name"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1C1917]/80"
                >
                  Full Name *
                </label>
                <input
                  id="cat-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-lg border border-[#1C1917]/20 bg-white px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#1C1917]/40 focus:border-[#B45309] focus:outline-none focus:ring-2 focus:ring-[#D97706]/25"
                />
              </div>

              <div>
                <label
                  htmlFor="cat-company"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1C1917]/80"
                >
                  Company &amp; Country *
                </label>
                <input
                  id="cat-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Your company name & country"
                  className="w-full rounded-lg border border-[#1C1917]/20 bg-white px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#1C1917]/40 focus:border-[#B45309] focus:outline-none focus:ring-2 focus:ring-[#D97706]/25"
                />
              </div>

              <div>
                <label
                  htmlFor="cat-contact"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1C1917]/80"
                >
                  Business Email or WhatsApp *
                </label>
                <input
                  id="cat-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Your work email or WhatsApp number"
                  className="w-full rounded-lg border border-[#1C1917]/20 bg-white px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#1C1917]/40 focus:border-[#B45309] focus:outline-none focus:ring-2 focus:ring-[#D97706]/25"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#B45309] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#D97706] cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Unlock &amp; Request B2B Catalogue</span>
              </button>
            </form>
          </>
        ) : (
          <div className="py-4 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B45309]">
              Catalogue Dispatched
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-[#1C1917]">
              Thank You, {name}
            </h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#1C1917]/75">
              Our export desk has registered your request for{" "}
              <span className="font-semibold text-[#1C1917]">{company}</span>{" "}
              and queued the 2026–2027 Wholesale Catalogue &amp; FOB Price List
              to <span className="font-semibold text-[#1C1917]">{contact}</span>.
            </p>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:justify-center">
              <a
                href={buildWhatsAppUrl(catalogueRequestMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-[#B45309] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#D97706]"
              >
                Get Instant PDF on WhatsApp
              </a>
              <a
                href={catalogueEmailHref}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#B45309]/40 bg-white px-4 py-2.5 text-sm font-semibold text-[#B45309] transition-colors hover:bg-[#F3EFE6]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Request</span>
              </a>
              <button
                type="button"
                onClick={resetAndClose}
                className="inline-flex items-center justify-center rounded-lg border border-[#1C1917]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#1C1917] transition-colors hover:bg-[#F3EFE6] cursor-pointer"
              >
                Back to Catalogue
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
