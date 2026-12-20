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
    <section className="relative bg-black py-24 sm:py-32 text-white border-t border-white/[0.08]">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div id="why-matrix" className="scroll-mt-24">
          <div className="max-w-[640px]">
            <div className="mb-4 inline-flex items-center gap-2 font-mono text-[11.5px] font-medium tracking-[0.16em] text-sage-400 uppercase">
              <span className="h-[6px] w-[6px] rounded-full bg-sage-400" aria-hidden="true" />
              Why Matrix IT Solutions
            </div>
            <h2 className="font-pixel text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.06] tracking-[-0.02em] text-white">
              Accountable from code to ceiling.
            </h2>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_MATRIX.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: (idx % 4) * 0.05, ease: EASE }}
                className="group border-t border-white/[0.14] pt-6 transition-colors hover:border-sage-400/70"
              >
                <span className="font-mono text-[22px] font-medium text-white/25 transition-colors group-hover:text-sage-400 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 text-[16.5px] font-semibold tracking-[-0.015em] text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.62] text-[#98a2ad]">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Seamless hairline-divided 3x3 OLED sector matrix */}
        <div
          id="industries"
          className="mt-28 scroll-mt-24 border-t border-white/[0.08] pt-20 grid grid-cols-1 gap-12 lg:grid-cols-12 items-start"
        >
          <div className="lg:col-span-4">
            <div className="mb-4 inline-flex items-center gap-2 font-mono text-[11.5px] font-medium tracking-[0.16em] text-steel-400 uppercase">
              <span className="h-[6px] w-[6px] rounded-full bg-steel-400" aria-hidden="true" />
              Sectors Served
            </div>
            <h2 className="font-pixel text-[clamp(1.9rem,3.1vw,2.65rem)] font-medium leading-[1.08] tracking-[-0.02em] text-white">
              Built for diverse environments.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#98a2ad]">
              From startups launching digital products to large campuses, clinics, retail floors, and industrial plants requiring reliable IT and HVAC.
            </p>
          </div>

          <div className="lg:col-span-8 overflow-hidden rounded-2xl border border-white/[0.11] bg-white/[0.09] grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((industry, idx) => {
              const Icon = INDUSTRY_ICONS[idx % INDUSTRY_ICONS.length];
              return (
                <div
                  key={industry.name}
                  className="group flex flex-col justify-between bg-[#050505] p-6 transition-colors duration-200 hover:bg-[#0d0d0d]"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-5 w-5 text-white/55 transition-colors group-hover:text-sage-400"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[10.5px] font-medium tracking-[0.08em] text-steel-400/80 uppercase">
                      {industry.short}
                    </span>
                  </div>
                  <h3 className="mt-8 text-[14.5px] font-semibold leading-snug text-white">
                    {industry.name}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
