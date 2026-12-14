"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171412]/65 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="catalogue-modal-title"
          onClick={resetAndClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
      >
          <motion.div
            className="luxury-border relative w-full max-w-lg rounded-2xl bg-[#F6F1E7] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
          >
        <motion.button
          type="button"
          onClick={resetAndClose}
          aria-label="Close catalogue modal"
          whileTap={{ scale: 0.97 }}
          className="absolute top-4 right-4 rounded-full p-2 text-[#171412]/60 transition-colors hover:bg-[#ECE4D6] hover:text-[#171412] cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </motion.button>

        {!submitted ? (
          <>
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#9A6728]/10 text-[#9A6728]">
                <FileSpreadsheet className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A6728]">
                  2026–2027 Wholesale Edition
                </p>
                <h2
                  id="catalogue-modal-title"
                  className="font-display text-2xl font-semibold text-[#171412]"
                >
                  Download B2B Export Catalogue
                </h2>
              </div>
            </div>

            <p className="mb-6 text-sm leading-relaxed text-[#171412]/75">
              Receive our 64-page PDF lookbook with FOB Moradabad / Nhava Sheva
              tier pricing, carton CBM specs, and MOQ sheets for 240+ artisanal
              brass SKUs. Direct inquiries:{" "}
              <a
                href={buildMailtoUrl("B2B Export Catalogue Inquiry")}
                className="font-medium text-[#9A6728] underline-offset-2 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="cat-name"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#171412]/80"
                >
                  Full Name *
                </label>
                <input
                  id="cat-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-lg border border-[#171412]/20 bg-white px-3.5 py-2.5 text-sm text-[#171412] placeholder:text-[#171412]/40 focus:border-[#9A6728] focus:outline-none focus:ring-2 focus:ring-[#C59348]/25"
                />
              </div>

              <div>
                <label
                  htmlFor="cat-company"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#171412]/80"
                >
                  Company &amp; Country *
                </label>
                <input
                  id="cat-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Your company name & country"
                  className="w-full rounded-lg border border-[#171412]/20 bg-white px-3.5 py-2.5 text-sm text-[#171412] placeholder:text-[#171412]/40 focus:border-[#9A6728] focus:outline-none focus:ring-2 focus:ring-[#C59348]/25"
                />
              </div>

              <div>
                <label
                  htmlFor="cat-contact"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#171412]/80"
                >
                  Business Email or WhatsApp *
                </label>
                <input
                  id="cat-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Your work email or WhatsApp number"
                  className="w-full rounded-lg border border-[#171412]/20 bg-white px-3.5 py-2.5 text-sm text-[#171412] placeholder:text-[#171412]/40 focus:border-[#9A6728] focus:outline-none focus:ring-2 focus:ring-[#C59348]/25"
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

              <motion.button
                type="submit"
                whileTap={{ scale: 0.97 }}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#9A6728] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#C59348] cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Unlock &amp; Request B2B Catalogue</span>
              </motion.button>
            </form>
          </>
        ) : (
          <div className="py-4 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A6728]">
              Catalogue Dispatched
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-[#171412]">
              Thank You, {name}
            </h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#171412]/75">
              Our export desk has registered your request for{" "}
              <span className="font-semibold text-[#171412]">{company}</span>{" "}
              and queued the 2026–2027 Wholesale Catalogue &amp; FOB Price List
              to <span className="font-semibold text-[#171412]">{contact}</span>.
            </p>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:justify-center">
              <a
                href={buildWhatsAppUrl(catalogueRequestMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-[#9A6728] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C59348]"
              >
                Get Instant PDF on WhatsApp
              </a>
              <a
                href={catalogueEmailHref}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#9A6728]/40 bg-white px-4 py-2.5 text-sm font-semibold text-[#9A6728] transition-colors hover:bg-[#ECE4D6]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Request</span>
              </a>
              <motion.button
                type="button"
                onClick={resetAndClose}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center rounded-lg border border-[#171412]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#171412] transition-colors hover:bg-[#ECE4D6] cursor-pointer"
              >
                Back to Catalogue
              </motion.button>
            </div>
          </div>
        )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
