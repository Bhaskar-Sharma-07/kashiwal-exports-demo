import React from "react";
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Factory,
  Globe2,
  Package,
  Ship,
  Sparkles,
} from "lucide-react";
import { EXPORT_STEPS, TRUST_STATS } from "@/data/products";

const STAT_ICONS = [Award, Globe2, Factory, Package];
const STEP_ICONS = [Sparkles, ClipboardCheck, Ship];

export function TrustAndProcess() {
  return (
    <>
      {/* Why Us / Manufacturing Strength */}
      <section
        id="why-us"
        className="border-b border-[#B45309]/15 bg-[#F3EFE6]/65 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B45309]">
              Manufacturing Strength
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
              Why Global Retail &amp; Hospitality Buyers Partner With Kashiwal
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#1C1917]/75 sm:text-base">
              Headquartered in Moradabad—India&apos;s renowned Brass City—we
              combine generational artisan metalwork with automated polishing,
              lacquering, and AQL-compliant export logistics.
            </p>
          </div>

          {/* 4 Required Stats Cards */}
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_STATS.map((stat, idx) => {
              const Icon = STAT_ICONS[idx % STAT_ICONS.length];
              return (
                <div
                  key={stat.label}
                  className="flex flex-col justify-between rounded-2xl border border-[#B45309]/20 bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#B45309]/10 text-[#B45309]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="mt-5 font-display text-2xl font-semibold text-[#1C1917]">
                      {stat.value}
                    </p>
                    <h3 className="mt-1 text-sm font-semibold text-[#B45309]">
                      {stat.label}
                    </h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#1C1917]/75">
                    {stat.detail}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Additional Compliance Strip */}
          <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-[#B45309]/20 bg-white p-6 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]"
                aria-hidden="true"
              />
              <div>
                <h4 className="text-sm font-semibold text-[#1C1917]">
                  Anti-Tarnish &amp; Salt-Spray Tested
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#1C1917]/70">
                  Clear electrophoretic &amp; PU lacquer coatings protect brass
                  surfaces in coastal and high-humidity hospitality climates.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]"
                aria-hidden="true"
              />
              <div>
                <h4 className="text-sm font-semibold text-[#1C1917]">
                  Ethical &amp; Compliant Foundry
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#1C1917]/70">
                  ISO 9001 quality system, lead-free food-safe brass alloys, and
                  transparent social compliance audits for EU &amp; US chains.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]"
                aria-hidden="true"
              />
              <div>
                <h4 className="text-sm font-semibold text-[#1C1917]">
                  Custom Finishes &amp; CAD Prototyping
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#1C1917]/70">
                  Available in Antique Brass, Burnished Copper, Brushed Gold,
                  Gunmetal Pewter, and Matte Powder Coat.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Export Process */}
      <section
        id="export-process"
        className="border-b border-[#B45309]/15 bg-[#FAF9F6] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B45309]">
              Streamlined Global Fulfillment
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
              Our 3-Step Export Process
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#1C1917]/75 sm:text-base">
              Predictable timelines from golden sample sign-off to customs-cleared
              port delivery.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {EXPORT_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              return (
                <div
                  key={item.step}
                  className="relative flex flex-col justify-between rounded-2xl border border-[#B45309]/20 bg-white p-7 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-3xl font-semibold text-[#B45309]/35">
                        {item.step}
                      </span>
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3EFE6] text-[#B45309]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-[#1C1917]">
                      {item.step.replace(/^0/, "")}. {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#1C1917]/75">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#1C1917]/10 pt-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
                      Deliverable:{" "}
                    </span>
                    <span className="text-xs font-medium text-[#1C1917]/80">
                      {item.deliverable}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
