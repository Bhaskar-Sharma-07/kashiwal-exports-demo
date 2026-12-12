"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";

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
  const [submittedInfo, setSubmittedInfo] = useState<{
    name: string;
    companyCountry: string;
    category: string;
  } | null>(null);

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
      category: selectedCategory,
    });
    setValues(INITIAL_VALUES);
  };

  return (
    <section
      id="contact"
      className="bg-[#F3EFE6]/65 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Export Desk Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B45309]">
              B2B Export Desk
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
              Request a Bulk FOB Quotation
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#1C1917]/75 sm:text-base">
              Share your assortment plan, target quantities, or custom drawings.
              Our Moradabad export specialists respond within 12 business hours
              with FOB/CIF pricing and sample timelines.
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-[#B45309]/20 bg-white p-6 shadow-xs">
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
                    Factory &amp; Showroom
                  </p>
                  <p className="mt-1 text-sm text-[#1C1917]">
                    Lakri Fazalpur Industrial Area, Moradabad, UP 244001, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
                    Export Trade Email
                  </p>
                  <a
                    href="mailto:exports@kashiwalbrass.com"
                    className="mt-1 block text-sm font-medium text-[#1C1917] hover:text-[#B45309]"
                  >
                    exports@kashiwalbrass.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
                    WhatsApp &amp; Direct Trade Line
                  </p>
                  <a
                    href="https://wa.me/919876543210?text=Hi%20Kashiwal%20Exports,%20I%20would%20like%20to%20discuss%20a%20bulk%20B2B%20order."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#1C1917] hover:text-[#B45309]"
                  >
                    <span>+91 98765 43210</span>
                    <MessageCircle
                      className="h-3.5 w-3.5 text-[#B45309]"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#B45309]/20 bg-white p-6 shadow-sm sm:p-8">
              {submittedInfo && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950"
                >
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
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1C1917]/80"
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
                      className="w-full rounded-lg border border-[#1C1917]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#1C1917]/40 focus:border-[#B45309] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D97706]/25"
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
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1C1917]/80"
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
                      placeholder="e.g., Nordik Living, Germany"
                      aria-invalid={Boolean(errors.companyCountry)}
                      className="w-full rounded-lg border border-[#1C1917]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#1C1917]/40 focus:border-[#B45309] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D97706]/25"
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
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1C1917]/80"
                    >
                      Email *
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      placeholder="buyer@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full rounded-lg border border-[#1C1917]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#1C1917]/40 focus:border-[#B45309] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D97706]/25"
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
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1C1917]/80"
                    >
                      WhatsApp Number *
                    </label>
                    <input
                      id="inq-whatsapp"
                      type="tel"
                      value={values.whatsapp}
                      onChange={(e) => handleChange("whatsapp", e.target.value)}
                      placeholder="+49 170 1234567"
                      aria-invalid={Boolean(errors.whatsapp)}
                      className="w-full rounded-lg border border-[#1C1917]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#1C1917]/40 focus:border-[#B45309] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D97706]/25"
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
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1C1917]/80"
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
                    className="w-full rounded-lg border border-[#1C1917]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#B45309] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D97706]/25"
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
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1C1917]/80"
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
                    className="w-full rounded-lg border border-[#1C1917]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#1C1917]/40 focus:border-[#B45309] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D97706]/25"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#B45309] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#D97706] focus:outline-none focus:ring-2 focus:ring-[#D97706] focus:ring-offset-2 cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Submit Bulk Export Inquiry</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
