"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProductCatalogue } from "@/components/ProductCatalogue";
import { TrustAndProcess } from "@/components/TrustAndProcess";
import {
  INQUIRY_CATEGORY_OPTIONS,
  InquirySection,
} from "@/components/InquirySection";
import { Footer } from "@/components/Footer";
import { CatalogueModal } from "@/components/CatalogueModal";
import { ScrollProgress } from "@/components/ScrollProgress";

export default function HomePage() {
  const [catalogueModalOpen, setCatalogueModalOpen] = useState(false);
  const [selectedInquiryCategory, setSelectedInquiryCategory] = useState(
    INQUIRY_CATEGORY_OPTIONS[0]
  );

  const handleRequestQuoteForCategory = (category: string) => {
    if (INQUIRY_CATEGORY_OPTIONS.includes(category)) {
      setSelectedInquiryCategory(category);
    }
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#F6F1E7] text-[#171412]">
        <ScrollProgress />
        <Navbar onOpenCatalogueModal={() => setCatalogueModalOpen(true)} />

        <main className="flex-1">
          <HeroSection />
          <ProductCatalogue
            onRequestQuoteForCategory={handleRequestQuoteForCategory}
          />
          <TrustAndProcess />
          <InquirySection
            selectedCategory={selectedInquiryCategory}
            onCategoryChange={setSelectedInquiryCategory}
          />
        </main>

        <Footer />

        <CatalogueModal
          isOpen={catalogueModalOpen}
          onClose={() => setCatalogueModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
