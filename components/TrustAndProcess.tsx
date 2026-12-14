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
import { Reveal } from "@/components/Reveal";
import { CraftBanner } from "@/components/CraftBanner";

const STAT_ICONS = [Award, Globe2, Factory, Package];
const STEP_ICONS = [Sparkles, ClipboardCheck, Ship];

export function TrustAndProcess() {
  return (
    <>
      <section
        id="why-us"
        className="gold-glow border-b border-[#9A6728]/15 bg-[#ECE4D6]/65 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A6728]">
              Manufacturing Strength
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#171412] sm:text-4xl">
              Why global buyers choose{" "}
              <span className="font-normal italic text-[#9A6728]">
                Kashiwal
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#171412]/75 sm:text-base">
              Headquartered in Moradabad—India&apos;s renowned Brass City—we
              combine generational artisan metalwork with automated polishing,
              lacquering, and AQL-compliant export logistics.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_STATS.map((stat, idx) => {
              const Icon = STAT_ICONS[idx % STAT_ICONS.length];
              return (
                <Reveal key={stat.label} className="h-full" delay={idx * 0.06}>
                  <div className="luxury-border flex h-full flex-col justify-between rounded-2xl bg-[#FDFBF7] p-6 shadow-xs transition-shadow hover:shadow-md">
                    <div>
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#9A6728]/10 text-[#9A6728]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <p className="mt-5 font-display text-2xl font-semibold text-[#171412]">
                        {stat.value}
                      </p>
                      <h3 className="mt-1 text-sm font-semibold text-[#9A6728]">
                        {stat.label}
                      </h3>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[#171412]/75">
                      {stat.detail}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="luxury-border mt-8 grid grid-cols-1 gap-4 rounded-2xl bg-[#FDFBF7] p-6 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6728]"
                aria-hidden="true"
              />
              <div>
                <h4 className="text-sm font-semibold text-[#171412]">
                  Anti-Tarnish &amp; Salt-Spray Tested
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#171412]/70">
                  Clear electrophoretic &amp; PU lacquer coatings protect brass
                  surfaces in coastal and high-humidity hospitality climates.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6728]"
                aria-hidden="true"
              />
              <div>
                <h4 className="text-sm font-semibold text-[#171412]">
                  Ethical &amp; Compliant Foundry
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#171412]/70">
                  ISO 9001 quality system, lead-free food-safe brass alloys, and
                  transparent social compliance audits for EU &amp; US chains.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6728]"
                aria-hidden="true"
              />
              <div>
                <h4 className="text-sm font-semibold text-[#171412]">
                  Custom Finishes &amp; CAD Prototyping
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#171412]/70">
                  Available in Antique Brass, Burnished Copper, Brushed Gold,
                  Gunmetal Pewter, and Matte Powder Coat.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CraftBanner />

      <section
        id="export-process"
        className="border-b border-[#9A6728]/15 bg-[#F6F1E7] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A6728]">
              Streamlined Global Fulfillment
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#171412] sm:text-4xl">
              A considered path to{" "}
              <span className="font-normal italic text-[#9A6728]">
                delivery
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#171412]/75 sm:text-base">
              Predictable timelines from golden sample sign-off to customs-cleared
              port delivery.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {EXPORT_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              return (
                <Reveal key={item.step} className="h-full" delay={idx * 0.08}>
                  <div className="luxury-border relative flex h-full flex-col justify-between rounded-2xl bg-[#FDFBF7] p-7 shadow-xs">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-display text-3xl font-semibold text-[#9A6728]/35">
                          {item.step}
                        </span>
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ECE4D6] text-[#9A6728]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                      </div>
                      <h3 className="mt-5 font-display text-xl font-semibold text-[#171412]">
                        {item.step.replace(/^0/, "")}. {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#171412]/75">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-6 border-t border-[#171412]/10 pt-4">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#9A6728]">
                        Deliverable:{" "}
                      </span>
                      <span className="text-xs font-medium text-[#171412]/80">
                        {item.deliverable}
                      </span>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
