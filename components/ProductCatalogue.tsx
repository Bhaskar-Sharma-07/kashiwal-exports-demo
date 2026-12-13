"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Box,
  Clock,
  Eye,
  Flower2,
  Frame,
  Lamp,
  Layers,
  Mail,
  MessageCircle,
  PackageCheck,
  Ruler,
  Scale,
  Search,
  Sparkles,
  Utensils,
  X,
} from "lucide-react";
import {
  buildProductMailtoUrl,
  buildProductWhatsAppUrl,
  FilterCategory,
  PRODUCT_CATEGORIES,
  PRODUCTS,
  Product,
} from "@/data/products";
import { SafeImage } from "@/components/SafeImage";

interface ProductCatalogueProps {
  onRequestQuoteForCategory?: (category: string) => void;
}

export function ProductCatalogue({
  onRequestQuoteForCategory,
}: ProductCatalogueProps) {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );

  useEffect(() => {
    if (!quickViewProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQuickViewProduct(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [quickViewProduct]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;
      const matchesQuery =
        q === "" ||
        product.name.toLowerCase().includes(q) ||
        product.sku.toLowerCase().includes(q) ||
        product.material.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const resetFilters = () => {
    setActiveCategory("All");
    setSearchQuery("");
  };

  const categoryIcons = [Sparkles, Lamp, Flower2, Utensils, Frame];

  return (
    <section
      id="collections"
      className="gold-glow border-b border-[#9E6B2B]/15 bg-[#F7F3EC] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E6B2B]">
              Wholesale Export Line Sheet
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1A1715] sm:text-4xl">
              Signature Brass &amp; Decor Collections
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#1A1715]/75 sm:text-base">
              Browse our core export-ready SKUs. Every piece can be customized in
              finish, dimensions, and private-label OEM packaging for container
              or air-freight dispatch.
            </p>
          </div>
          <div className="text-sm font-medium text-[#1A1715]/70">
            Showing{" "}
            <span className="font-semibold text-[#9E6B2B]">
              {filteredProducts.length}
            </span>{" "}
            of {PRODUCTS.length} export SKUs
          </div>
        </div>

        {/* Filter Tabs + Search Bar */}
        <div className="luxury-border mt-8 flex flex-col gap-4 rounded-2xl bg-[#FDFBF7] p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Product categories"
            className="flex flex-wrap gap-2"
          >
            {PRODUCT_CATEGORIES.map((category, index) => {
              const isActive = activeCategory === category;
              const CategoryIcon = categoryIcons[index];
              return (
                <motion.button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  whileTap={{ scale: 0.97 }}
                  className={`relative inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm cursor-pointer ${
                    isActive
                      ? "text-white"
                      : "text-[#1A1715]/80 hover:bg-[#9E6B2B]/10 hover:text-[#9E6B2B]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-category"
                      className="absolute inset-0 rounded-lg bg-[#9E6B2B] shadow-xs"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <CategoryIcon
                    className="relative z-10 h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                  <span className="relative z-10">{category}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#1A1715]/45"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by product name or SKU (e.g. KB-101)"
              aria-label="Search products by name or SKU"
              className="w-full rounded-lg border border-[#1A1715]/20 bg-[#F7F3EC] py-2.5 pr-9 pl-10 text-sm text-[#1A1715] placeholder:text-[#1A1715]/45 focus:border-[#9E6B2B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B8863B]/25"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search query"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-[#1A1715]/50 hover:bg-[#EDE6DA] hover:text-[#1A1715] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product, index) => (
              <motion.article
                key={product.sku}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.7,
                  delay: (index % 4) * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="luxury-border group flex flex-col overflow-hidden rounded-2xl bg-[#FDFBF7] shadow-xs transition-[border-color,box-shadow] duration-300 hover:border-[#9E6B2B]/50 hover:shadow-[0_16px_45px_rgba(74,49,21,0.12)]"
              >
                {/* Product Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EDE6DA]">
                  <SafeImage
                    src={product.imageUrl}
                    alt={product.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-[600ms] group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-md bg-[#1A1715]/85 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-white backdrop-blur-xs">
                    {product.sku}
                  </span>
                  <span className="absolute right-3 bottom-3 rounded-md bg-[#F7F3EC]/95 px-2.5 py-1 text-[11px] font-semibold text-[#9E6B2B] shadow-xs">
                    {product.moq}
                  </span>
                </div>

                {/* Product Body */}
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#9E6B2B]">
                    {product.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-[#1A1715]">
                    {product.name}
                  </h3>

                  <dl className="mt-3 space-y-1.5 border-t border-[#1A1715]/10 pt-3 text-xs text-[#1A1715]/75">
                    <div className="flex items-start gap-2">
                      <Layers
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9E6B2B]"
                        aria-hidden="true"
                      />
                      <span>{product.material}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Ruler
                        className="h-3.5 w-3.5 shrink-0 text-[#9E6B2B]"
                        aria-hidden="true"
                      />
                      <span>Dimensions: {product.dimensions}</span>
                    </div>
                  </dl>

                  {/* Card Actions */}
                  <div className="mt-5 flex flex-col gap-2 pt-1">
                    <motion.button
                      type="button"
                      onClick={() => setQuickViewProduct(product)}
                      whileTap={{ scale: 0.97 }}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#1A1715]/20 bg-[#F7F3EC] px-3.5 py-2.5 text-xs font-semibold text-[#1A1715] transition-colors hover:border-[#9E6B2B] hover:bg-[#EDE6DA] hover:text-[#9E6B2B] cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Quick View</span>
                    </motion.button>

                    <motion.a
                      href={buildProductWhatsAppUrl(product)}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileTap={{ scale: 0.97 }}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#9E6B2B] px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#B8863B]"
                    >
                      <MessageCircle
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      <span>Bulk Quote on WhatsApp</span>
                    </motion.a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-[#9E6B2B]/35 bg-white px-6 py-14 text-center">
            <p className="font-display text-xl font-semibold text-[#1A1715]">
              No matching export products found
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#1A1715]/70">
              No SKUs matched &ldquo;{searchQuery}&rdquo; in {activeCategory}.
              Clear your filters or contact us for bespoke OEM brass
              fabrication.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#9E6B2B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B8863B] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Product Quick View Modal */}
      <AnimatePresence>
        {quickViewProduct && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1715]/70 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="quickview-title"
            onClick={() => setQuickViewProduct(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="luxury-border relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-[#F7F3EC] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
            >
              <button
                type="button"
                onClick={() => setQuickViewProduct(null)}
                aria-label="Close product quick view"
                className="absolute top-4 right-4 z-10 rounded-full bg-white/90 p-2 text-[#1A1715] shadow-sm transition-colors hover:bg-[#EDE6DA] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Image Pane */}
              <div className="bg-[#EDE6DA] md:col-span-5">
                <div className="aspect-[4/3] h-full w-full md:aspect-auto">
                  <SafeImage
                    src={quickViewProduct.imageUrl}
                    alt={quickViewProduct.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Specs Pane */}
              <div className="p-6 sm:p-8 md:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-[#1A1715] px-2.5 py-1 text-xs font-semibold tracking-wider text-white">
                    {quickViewProduct.sku}
                  </span>
                  <span className="rounded-md bg-[#9E6B2B]/10 px-2.5 py-1 text-xs font-semibold text-[#9E6B2B]">
                    {quickViewProduct.category}
                  </span>
                </div>

                <h3
                  id="quickview-title"
                  className="mt-3 font-display text-2xl font-semibold text-[#1A1715]"
                >
                  {quickViewProduct.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#1A1715]/80">
                  {quickViewProduct.description}
                </p>

                <dl className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-[#9E6B2B]/15 bg-white p-4 text-xs sm:grid-cols-2">
                  <div>
                    <dt className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#9E6B2B]">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Material</span>
                    </dt>
                    <dd className="mt-1 text-[#1A1715]">
                      {quickViewProduct.material}
                    </dd>
                  </div>

                  <div>
                    <dt className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#9E6B2B]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Surface Finish</span>
                    </dt>
                    <dd className="mt-1 text-[#1A1715]">
                      {quickViewProduct.finish}
                    </dd>
                  </div>

                  <div>
                    <dt className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#9E6B2B]">
                      <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Dimensions</span>
                    </dt>
                    <dd className="mt-1 text-[#1A1715]">
                      {quickViewProduct.dimensions}
                    </dd>
                  </div>

                  <div>
                    <dt className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#9E6B2B]">
                      <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Net Weight</span>
                    </dt>
                    <dd className="mt-1 text-[#1A1715]">
                      {quickViewProduct.weight}
                    </dd>
                  </div>

                  <div>
                    <dt className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#9E6B2B]">
                      <PackageCheck
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      <span>Minimum Order</span>
                    </dt>
                    <dd className="mt-1 font-semibold text-[#1A1715]">
                      {quickViewProduct.moq}
                    </dd>
                  </div>

                  <div>
                    <dt className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#9E6B2B]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Lead Time</span>
                    </dt>
                    <dd className="mt-1 text-[#1A1715]">
                      {quickViewProduct.leadTime}
                    </dd>
                  </div>

                  <div className="sm:col-span-2">
                    <dt className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#9E6B2B]">
                      <Box className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Export Packaging &amp; OEM</span>
                    </dt>
                    <dd className="mt-1 text-[#1A1715]">
                      {quickViewProduct.packaging} •{" "}
                      {quickViewProduct.customization}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                  <motion.a
                    href={buildProductWhatsAppUrl(quickViewProduct)}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#9E6B2B] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B8863B]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Bulk Quote on WhatsApp</span>
                  </motion.a>

                  <a
                    href={buildProductMailtoUrl(quickViewProduct)}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#9E6B2B]/40 bg-white px-4 py-3 text-sm font-semibold text-[#9E6B2B] transition-colors hover:bg-[#EDE6DA]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email Quote</span>
                  </a>

                  {onRequestQuoteForCategory && (
                    <button
                      type="button"
                      onClick={() => {
                        const cat = quickViewProduct.category;
                        setQuickViewProduct(null);
                        onRequestQuoteForCategory(cat);
                      }}
                      className="inline-flex items-center justify-center rounded-lg border border-[#1A1715]/20 bg-white px-4 py-3 text-sm font-semibold text-[#1A1715] transition-colors hover:border-[#9E6B2B] hover:text-[#9E6B2B] cursor-pointer"
                    >
                      Inquiry Form
                    </button>
                  )}
                </div>
              </div>
            </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
