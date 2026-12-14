"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  PHONE_DISPLAY,
  PHONE_TEL_URL,
} from "@/data/products";
import { Reveal } from "@/components/Reveal";

interface InquirySectionProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

interface FormValues {
  name: string;
  companyCountry: string;
  email: string;
  whatsapp: string;
  message: string;
}

interface SubmittedInquiry extends FormValues {
  category: string;
}

type FormErrors = Partial<Record<keyof FormValues | "category", string>>;

export const INQUIRY_CATEGORY_OPTIONS = [
  "Lighting & Lanterns",
  "Planters & Vases",
  "Tableware",
  "Wall Art",
  "Architectural Hardware / Custom OEM",
];

const INITIAL_VALUES: FormValues = {
  name: "",
  companyCountry: "",
  email: "",
  whatsapp: "",
  message: "",
};

export function InquirySection({
  selectedCategory,
  onCategoryChange,
}: InquirySectionProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedInfo, setSubmittedInfo] = useState<SubmittedInquiry | null>(
    null
  );

  const validate = (v: FormValues, category: string): FormErrors => {
    const next: FormErrors = {};
    if (!v.name.trim()) next.name = "Please enter your full name.";
    if (!v.companyCountry.trim()) {
      next.companyCountry = "Please enter your company name and country.";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!v.email.trim()) {
      next.email = "Please enter your business email.";
    } else if (!emailPattern.test(v.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!v.whatsapp.trim() || v.whatsapp.trim().length < 7) {
      next.whatsapp = "Please enter a valid WhatsApp or phone number.";
    }
    if (!category.trim()) {
      next.category = "Please select a product category.";
    }
    if (!v.message.trim() || v.message.trim().length < 10) {
      next.message =
        "Please include target SKUs, estimated order quantity, or customization requirements (min. 10 characters).";
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values, selectedCategory);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedInfo({
      name: values.name.trim(),
      companyCountry: values.companyCountry.trim(),
      email: values.email.trim(),
      whatsapp: values.whatsapp.trim(),
      category: selectedCategory,
      message: values.message.trim(),
    });
    setValues(INITIAL_VALUES);
  };

  const directEmailHref = buildMailtoUrl(
    "B2B Bulk Export Inquiry - Kashiwal Brass Exports",
    "Hi Kashiwal Exports,\n\nI would like to request an FOB bulk quotation for:\n- Product Category / SKU:\n- Target Quantity:\n- Destination Port:\n\nThank you."
  );

  const directWhatsAppHref = buildWhatsAppUrl(
    "Hi Kashiwal Exports, I would like your B2B product catalogue, MOQ details, and FOB bulk pricing. I will share my target SKUs and order quantities."
  );

  const submittedWhatsAppHref = submittedInfo
    ? buildWhatsAppUrl(
        `Hi Kashiwal Exports, I just submitted a B2B inquiry:\nName: ${submittedInfo.name}\nCompany/Country: ${submittedInfo.companyCountry}\nEmail: ${submittedInfo.email}\nWhatsApp: ${submittedInfo.whatsapp}\nCategory: ${submittedInfo.category}\nDetails: ${submittedInfo.message}`
      )
    : "";

  const submittedEmailHref = submittedInfo
    ? buildMailtoUrl(
        `B2B Bulk Export Inquiry — ${submittedInfo.companyCountry} (${submittedInfo.category})`,
        `Hi Kashiwal Exports,\n\nPlease find my B2B bulk inquiry details below:\n\nName: ${submittedInfo.name}\nCompany / Country: ${submittedInfo.companyCountry}\nBusiness Email: ${submittedInfo.email}\nWhatsApp / Phone: ${submittedInfo.whatsapp}\nProduct Category: ${submittedInfo.category}\n\nOrder Details:\n${submittedInfo.message}\n\nPlease share FOB pricing, MOQ, and lead time.`
      )
    : "";

  return (
    <section
      id="contact"
      className="bg-[#ECE4D6]/65 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Export Desk Details */}
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A6728]">
              B2B Export Desk
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#171412] sm:text-4xl">
              Begin a{" "}
              <span className="font-normal italic text-[#9A6728]">
                considered
              </span>{" "}
              conversation
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#171412]/75 sm:text-base">
              Share your assortment plan, target quantities, or custom drawings.
              Our Moradabad export specialists respond within 12 business hours
              with FOB/CIF pricing and sample timelines.
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-[#9A6728]/20 bg-white p-6 shadow-xs">
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6728]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9A6728]">
                    Factory &amp; Showroom
                  </p>
                  <p className="mt-1 text-sm text-[#171412]">
                    Lakri Fazalpur Industrial Area, Moradabad, UP 244001, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6728]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9A6728]">
                    Export Trade Email
                  </p>
                  <a
                    href={directEmailHref}
                    className="mt-1 block text-sm font-medium text-[#171412] hover:text-[#9A6728]"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6728]"
                  aria-hidden="true"
                />
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9A6728]">
                    Phone &amp; WhatsApp Trade Line
                  </p>
                  <a
                    href={PHONE_TEL_URL}
                    className="block text-sm font-medium text-[#171412] hover:text-[#9A6728]"
                  >
                    {PHONE_DISPLAY}
                  </a>
                  <a
                    href={directWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A6728] hover:text-[#C59348]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Chat on WhatsApp ({PHONE_DISPLAY})</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Form Card */}
          <Reveal className="lg:col-span-7">
            <div className="rounded-2xl border border-[#9A6728]/20 bg-white p-6 shadow-sm sm:p-8">
              {submittedInfo && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <div className="text-sm">
                      <p className="font-semibold">
                        Bulk Export Inquiry Received — Thank You,{" "}
                        {submittedInfo.name}!
                      </p>
                      <p className="mt-1 text-emerald-900/85">
                        Our export manager has logged your inquiry for{" "}
                        <span className="font-medium">
                          {submittedInfo.companyCountry}
                        </span>{" "}
                        ({submittedInfo.category}) and will send your FOB quote
                        within 12 business hours.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <a
                          href={submittedWhatsAppHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#9A6728] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#C59348]"
                        >
                          <MessageCircle
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>Send Inquiry on WhatsApp</span>
                        </a>
                        <a
                          href={submittedEmailHref}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-700/25 bg-white px-3.5 py-2 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100/60"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Send Copy via Email</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#171412]/80"
                    >
                      Name *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full rounded-lg border border-[#171412]/20 bg-[#F6F1E7] px-3.5 py-2.5 text-sm text-[#171412] placeholder:text-[#171412]/40 focus:border-[#9A6728] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59348]/25"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inq-company"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#171412]/80"
                    >
                      Company / Country *
                    </label>
                    <input
                      id="inq-company"
                      type="text"
                      value={values.companyCountry}
                      onChange={(e) =>
                        handleChange("companyCountry", e.target.value)
                      }
                      placeholder="Your company name & country"
                      aria-invalid={Boolean(errors.companyCountry)}
                      className="w-full rounded-lg border border-[#171412]/20 bg-[#F6F1E7] px-3.5 py-2.5 text-sm text-[#171412] placeholder:text-[#171412]/40 focus:border-[#9A6728] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59348]/25"
                    />
                    {errors.companyCountry && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {errors.companyCountry}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-email"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#171412]/80"
                    >
                      Email *
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      placeholder="Your business email address"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full rounded-lg border border-[#171412]/20 bg-[#F6F1E7] px-3.5 py-2.5 text-sm text-[#171412] placeholder:text-[#171412]/40 focus:border-[#9A6728] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59348]/25"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inq-whatsapp"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#171412]/80"
                    >
                      WhatsApp Number *
                    </label>
                    <input
                      id="inq-whatsapp"
                      type="tel"
                      value={values.whatsapp}
                      onChange={(e) => handleChange("whatsapp", e.target.value)}
                      placeholder="Your WhatsApp or phone number"
                      aria-invalid={Boolean(errors.whatsapp)}
                      className="w-full rounded-lg border border-[#171412]/20 bg-[#F6F1E7] px-3.5 py-2.5 text-sm text-[#171412] placeholder:text-[#171412]/40 focus:border-[#9A6728] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59348]/25"
                    />
                    {errors.whatsapp && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {errors.whatsapp}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-category"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#171412]/80"
                  >
                    Product Category *
                  </label>
                  <select
                    id="inq-category"
                    value={selectedCategory}
                    onChange={(e) => {
                      onCategoryChange(e.target.value);
                      if (errors.category) {
                        setErrors((prev) => ({ ...prev, category: undefined }));
                      }
                    }}
                    className="w-full rounded-lg border border-[#171412]/20 bg-[#F6F1E7] px-3.5 py-2.5 text-sm text-[#171412] focus:border-[#9A6728] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59348]/25"
                  >
                    {INQUIRY_CATEGORY_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.category}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inq-message"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#171412]/80"
                  >
                    Order Details &amp; Target Quantities *
                  </label>
                  <textarea
                    id="inq-message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    placeholder="Specify SKU codes (e.g. KB-101, KB-202), estimated container/unit volume, preferred brass finish, and destination port..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full rounded-lg border border-[#171412]/20 bg-[#F6F1E7] px-3.5 py-2.5 text-sm text-[#171412] placeholder:text-[#171412]/40 focus:border-[#9A6728] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59348]/25"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#9A6728] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#C59348] focus:outline-none focus:ring-2 focus:ring-[#C59348] focus:ring-offset-2 cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Submit Bulk Export Inquiry</span>
                </motion.button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
