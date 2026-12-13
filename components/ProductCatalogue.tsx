"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Clock,
  Eye,
  Layers,
  Mail,
  MessageCircle,
  PackageCheck,
  Ruler,
  Scale,
  Search,
  Sparkles,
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

  return (
    <section
      id="collections"
      className="border-b border-[#B45309]/15 bg-[#FAF9F6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B45309]">
              Wholesale Export Line Sheet
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
              Signature Brass &amp; Decor Collections
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#1C1917]/75 sm:text-base">
              Browse our core export-ready SKUs. Every piece can be customized in
              finish, dimensions, and private-label OEM packaging for container
              or air-freight dispatch.
            </p>
          </div>
          <div className="text-sm font-medium text-[#1C1917]/70">
            Showing{" "}
            <span className="font-semibold text-[#B45309]">
              {filteredProducts.length}
            </span>{" "}
            of {PRODUCTS.length} export SKUs
          </div>
        </div>

        {/* Filter Tabs + Search Bar */}
        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-[#B45309]/20 bg-white p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Product categories"
            className="flex flex-wrap gap-2"
          >
            {PRODUCT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm cursor-pointer ${
                    isActive
                      ? "bg-[#B45309] text-white shadow-xs"
                      : "bg-[#F3EFE6] text-[#1C1917]/80 hover:bg-[#B45309]/15 hover:text-[#B45309]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#1C1917]/45"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by product name or SKU (e.g. KB-101)"
              aria-label="Search products by name or SKU"
              className="w-full rounded-lg border border-[#1C1917]/20 bg-[#FAF9F6] py-2.5 pr-9 pl-10 text-sm text-[#1C1917] placeholder:text-[#1C1917]/45 focus:border-[#B45309] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D97706]/25"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search query"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-[#1C1917]/50 hover:bg-[#F3EFE6] hover:text-[#1C1917] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <article
                key={product.sku}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#B45309]/15 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#B45309]/40 hover:shadow-lg"
              >
                {/* Product Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3EFE6]">
                  <SafeImage
                    src={product.imageUrl}
                    alt={product.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-md bg-[#1C1917]/85 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-white backdrop-blur-xs">
                    {product.sku}
                  </span>
                  <span className="absolute right-3 bottom-3 rounded-md bg-[#FAF9F6]/95 px-2.5 py-1 text-[11px] font-semibold text-[#B45309] shadow-xs">
                    {product.moq}
                  </span>
                </div>

                {/* Product Body */}
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#B45309]">
                    {product.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-[#1C1917]">
                    {product.name}
                  </h3>

                  <dl className="mt-3 space-y-1.5 border-t border-[#1C1917]/10 pt-3 text-xs text-[#1C1917]/75">
                    <div className="flex items-start gap-2">
                      <Layers
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B45309]"
                        aria-hidden="true"
                      />
                      <span>{product.material}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Ruler
                        className="h-3.5 w-3.5 shrink-0 text-[#B45309]"
                        aria-hidden="true"
                      />
                      <span>Dimensions: {product.dimensions}</span>
                    </div>
                  </dl>

                  {/* Card Actions */}
                  <div className="mt-5 flex flex-col gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setQuickViewProduct(product)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#1C1917]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-xs font-semibold text-[#1C1917] transition-colors hover:border-[#B45309] hover:bg-[#F3EFE6] hover:text-[#B45309] cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Quick View</span>
                    </button>

                    <a
                      href={buildProductWhatsAppUrl(product)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#B45309] px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#D97706]"
                    >
                      <MessageCircle
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      <span>Bulk Quote on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-[#B45309]/35 bg-white px-6 py-14 text-center">
            <p className="font-display text-xl font-semibold text-[#1C1917]">
              No matching export products found
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#1C1917]/70">
              No SKUs matched &ldquo;{searchQuery}&rdquo; in {activeCategory}.
              Clear your filters or contact us for bespoke OEM brass
              fabrication.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#B45309] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#D97706] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Product Quick View Modal */}
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quickview-title"
          onClick={() => setQuickViewProduct(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#B45309]/25 bg-[#FAF9F6] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close product quick view"
              className="absolute top-4 right-4 z-10 rounded-full bg-white/90 p-2 text-[#1C1917] shadow-sm transition-colors hover:bg-[#F3EFE6] cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Image Pane */}
              <div className="bg-[#F3EFE6] md:col-span-5">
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
                  <span className="rounded-md bg-[#1C1917] px-2.5 py-1 text-xs font-semibold tracking-wider text-white">
                    {quickViewProduct.sku}
                  </span>
                  <span className="rounded-md bg-[#B45309]/10 px-2.5 py-1 text-xs font-semibold text-[#B45309]">
                    {quickViewProduct.category}
                  </span>
                </div>

                <h3
                  id="quickview-title"
                  className="mt-3 font-display text-2xl font-semibold text-[#1C1917]"
                >
                  {quickViewProduct.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#1C1917]/80">
                  {quickViewProduct.description}
                </p>

                <dl className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-[#B45309]/15 bg-white p-4 text-xs sm:grid-cols-2">
                  <div>
                    <dt className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#B45309]">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Material</span>
                    </dt>
                    <dd className="mt-1 text-[#1C1917]">
                      {quickViewProduct.material}
                    </dd>
                  </div>

                  <div>
                    <dt className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#B45309]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Surface Finish</span>
                    </dt>
                    <dd className="mt-1 text-[#1C1917]">
                      {quickViewProduct.finish}
                    </dd>
                  </div>

                  <div>
                    <dt className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#B45309]">
                      <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Dimensions</span>
                    </dt>
                    <dd className="mt-1 text-[#1C1917]">
                      {quickViewProduct.dimensions}
                    </dd>
                  </div>

                  <div>
                    <dt className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#B45309]">
                      <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Net Weight</span>
                    </dt>
                    <dd className="mt-1 text-[#1C1917]">
                      {quickViewProduct.weight}
                    </dd>
                  </div>

                  <div>
                    <dt className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#B45309]">
                      <PackageCheck
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      <span>Minimum Order</span>
                    </dt>
                    <dd className="mt-1 font-semibold text-[#1C1917]">
                      {quickViewProduct.moq}
                    </dd>
                  </div>

                  <div>
                    <dt className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#B45309]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Lead Time</span>
                    </dt>
                    <dd className="mt-1 text-[#1C1917]">
                      {quickViewProduct.leadTime}
                    </dd>
                  </div>

                  <div className="sm:col-span-2">
                    <dt className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#B45309]">
                      <Box className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Export Packaging &amp; OEM</span>
                    </dt>
                    <dd className="mt-1 text-[#1C1917]">
                      {quickViewProduct.packaging} •{" "}
                      {quickViewProduct.customization}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                  <a
                    href={buildProductWhatsAppUrl(quickViewProduct)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#B45309] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#D97706]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Bulk Quote on WhatsApp</span>
                  </a>

                  <a
                    href={buildProductMailtoUrl(quickViewProduct)}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#B45309]/40 bg-white px-4 py-3 text-sm font-semibold text-[#B45309] transition-colors hover:bg-[#F3EFE6]"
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
                      className="inline-flex items-center justify-center rounded-lg border border-[#1C1917]/20 bg-white px-4 py-3 text-sm font-semibold text-[#1C1917] transition-colors hover:border-[#B45309] hover:text-[#B45309] cursor-pointer"
                    >
                      Inquiry Form
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
