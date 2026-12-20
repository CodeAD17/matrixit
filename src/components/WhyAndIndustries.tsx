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
    <section className="relative overflow-hidden bg-[#060f1a] py-24 sm:py-32 text-white border-t border-white/10">
      <div
        className="arch-grid-dark pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute left-[-6%] top-1/4 h-[420px] w-[420px] rounded-full bg-sage-500/20 blur-[120px] animate-glow-drift"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[-6%] bottom-1/4 h-[440px] w-[440px] rounded-full bg-steel-500/22 blur-[130px] animate-glow-drift-delayed"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1180px] px-5 sm:px-8">
        <div id="why-matrix" className="scroll-mt-24">
          <div className="max-w-[620px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-[#0b1726] px-3.5 py-1 text-[12px] font-medium tracking-[0.04em] text-mist uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-sage-400" aria-hidden="true" />
              Why Matrix IT Solutions
            </span>
            <h2 className="font-pixel mt-5 text-[clamp(2rem,3.6vw,3.05rem)] font-medium leading-[1.08] tracking-[-0.02em] text-white">
              Accountable from code to ceiling.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_MATRIX.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: (idx % 4) * 0.05, ease: EASE }}
                className="glass-tile rounded-2xl p-6 transition-colors"
              >
                <span className="font-mono text-[11.5px] font-semibold text-steel-400 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2.5 text-[16px] font-semibold tracking-[-0.01em] text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-white/68">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <div
          id="industries"
          className="mt-24 scroll-mt-24 border-t border-white/10 pt-20 grid grid-cols-1 gap-12 lg:grid-cols-12 items-start"
        >
          <div className="lg:col-span-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-[#0b1726] px-3.5 py-1 text-[12px] font-medium tracking-[0.04em] text-mist uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-steel-400" aria-hidden="true" />
              Sectors Served
            </span>
            <h2 className="font-pixel mt-5 text-[clamp(1.85rem,3vw,2.6rem)] font-medium leading-[1.1] tracking-[-0.02em] text-white">
              Built for diverse environments.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.62] text-white/68">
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
                  className="glass-tile group flex flex-col justify-between rounded-2xl p-5 transition-all duration-200"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-white/[0.06] text-steel-200 transition-colors group-hover:border-sage-400/40 group-hover:bg-sage-500/18 group-hover:text-sage-400">
                    <Icon className="h-4.5 w-4.5" strokeWidth={1.7} aria-hidden="true" />
                  </div>
                  <div className="mt-5">
                    <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-steel-400 uppercase">
                      {industry.short}
                    </span>
                    <h3 className="mt-1 text-[14.5px] font-semibold leading-snug text-white">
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
