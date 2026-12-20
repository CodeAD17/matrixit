'use client';

import {
  Briefcase,
  Building2,
  Factory,
  GraduationCap,
  HardHat,
  HeartPulse,
  Home,
  Rocket,
  Store,
} from 'lucide-react';
import { motion } from 'motion/react';
import { INDUSTRIES, WHY_MATRIX } from '@/data/matrix';

const INDUSTRY_ICONS = [
  Briefcase,
  Building2,
  Rocket,
  GraduationCap,
  HeartPulse,
  Store,
  HardHat,
  Factory,
  Home,
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function WhyAndIndustries() {
  return (
    <section className="relative overflow-hidden bg-ivory py-24 sm:py-32 text-navy-800">
      <div
        className="arch-grid-light pointer-events-none absolute inset-0 opacity-55"
        aria-hidden="true"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute left-[-6%] top-1/3 h-72 w-72 rounded-full bg-sage-500/10 blur-[90px] animate-glow-drift"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[-6%] bottom-1/4 h-72 w-72 rounded-full bg-steel-500/10 blur-[90px] animate-glow-drift-delayed"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1180px] px-5 sm:px-8">
        {/* Why Matrix IT Solutions */}
        <div id="why-matrix" className="scroll-mt-24">
          <div className="max-w-[620px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-navy-800/12 bg-white px-3.5 py-1 text-[12px] font-medium tracking-[0.04em] text-navy-800/80 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-sage-500" aria-hidden="true" />
              Why Matrix IT Solutions
            </span>
            <h2 className="font-pixel mt-5 text-[clamp(2rem,3.6vw,3.05rem)] font-medium leading-[1.08] tracking-[-0.02em] text-navy-800">
              Accountable from code to ceiling.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_MATRIX.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: (idx % 4) * 0.05, ease: EASE }}
                className="border-t border-navy-800/15 pt-5"
              >
                <span className="font-mono text-[11.5px] font-semibold text-steel-600 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2.5 text-[16px] font-semibold tracking-[-0.01em] text-navy-800">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-muted">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Industries & Customers Served */}
        <div
          id="industries"
          className="mt-24 scroll-mt-24 border-t border-navy-800/10 pt-20 grid grid-cols-1 gap-12 lg:grid-cols-12 items-start"
        >
          <div className="lg:col-span-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-navy-800/12 bg-white px-3.5 py-1 text-[12px] font-medium tracking-[0.04em] text-navy-800/80 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-steel-500" aria-hidden="true" />
              Sectors Served
            </span>
            <h2 className="font-pixel mt-5 text-[clamp(1.85rem,3vw,2.6rem)] font-medium leading-[1.1] tracking-[-0.02em] text-navy-800">
              Built for diverse environments.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.62] text-muted">
              From startups launching digital products to large campuses, clinics, retail floors, and industrial plants requiring reliable IT and HVAC.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((industry, idx) => {
              const Icon = INDUSTRY_ICONS[idx % INDUSTRY_ICONS.length];
              return (
                <motion.div
                  key={industry.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: (idx % 3) * 0.05, ease: EASE }}
                  className="group flex flex-col justify-between rounded-2xl border border-navy-800/10 bg-white p-5 transition-all duration-200 hover:border-sage-500/40 hover:shadow-[0_10px_28px_rgba(16,38,62,0.06)]"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ice-100 text-navy-800 transition-colors group-hover:bg-sage-100 group-hover:text-sage-600">
                    <Icon className="h-4.5 w-4.5" strokeWidth={1.7} aria-hidden="true" />
                  </div>
                  <div className="mt-5">
                    <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-steel-600 uppercase">
                      {industry.short}
                    </span>
                    <h3 className="mt-1 text-[14.5px] font-semibold leading-snug text-navy-800">
                      {industry.name}
                    </h3>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
