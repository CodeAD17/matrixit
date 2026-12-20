'use client';

import { Compass, Target } from 'lucide-react';
import { motion } from 'motion/react';
import { APPROACH_STEPS, CORE_VALUES, VISION_MISSION } from '@/data/matrix';
import { MatrixLogo } from './MatrixLogo';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Overview() {
  return (
    <section
      id="overview"
      className="relative bg-black py-24 sm:py-32 text-white border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="lg:col-span-6"
          >
            <div className="mb-8">
              <MatrixLogo tone="light" showDescriptor />
            </div>

            <div className="mb-5 inline-flex items-center gap-2 text-[11.5px] font-mono font-medium tracking-[0.16em] text-sage-400 uppercase">
              <span className="h-[6px] w-[6px] rounded-full bg-sage-400" aria-hidden="true" />
              Company Overview
            </div>

            <h2 className="font-pixel text-[clamp(2.1rem,3.8vw,3.3rem)] font-medium leading-[1.06] tracking-[-0.02em] text-white">
              Digital systems &amp; physical space, unified.
            </h2>

            <p className="mt-6 max-w-[540px] text-[16px] leading-[1.7] text-[#a6b0ba] sm:text-[16.5px]">
              {VISION_MISSION.overview}
            </p>

            <div className="mt-9 flex flex-wrap gap-2">
              {[
                'Software & Apps',
                'Digital Growth',
                'Enterprise Integration',
                'Structured Cabling',
                'AMC & Security',
                'Interiors & HVAC',
              ].map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full border border-white/[0.14] bg-[#080808] px-3.5 py-1 text-[12px] font-medium text-white/82"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Architectural left-accented Mission & Vision monoliths */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="flex flex-col gap-6 lg:col-span-6 lg:pt-6"
          >
            <div className="relative rounded-2xl border border-white/[0.1] bg-[#080808] p-8 pl-9">
              <span
                className="absolute left-0 top-7 bottom-7 w-[2px] rounded-full bg-sage-400"
                aria-hidden="true"
              />
              <div className="flex items-center gap-2.5 text-sage-400">
                <Target className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                <span className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase">
                  Mission
                </span>
              </div>
              <p className="mt-4 text-[15.5px] leading-[1.68] text-white/86">
                {VISION_MISSION.mission}
              </p>
            </div>

            <div className="relative rounded-2xl border border-white/[0.1] bg-[#080808] p-8 pl-9">
              <span
                className="absolute left-0 top-7 bottom-7 w-[2px] rounded-full bg-steel-400"
                aria-hidden="true"
              />
              <div className="flex items-center gap-2.5 text-steel-400">
                <Compass className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                <span className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase">
                  Vision
                </span>
              </div>
              <p className="mt-4 text-[15.5px] leading-[1.68] text-white/86">
                {VISION_MISSION.vision}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Connected horizontal execution axis */}
        <div className="mt-28 border-t border-white/[0.08] pt-16">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-sage-400 uppercase">
                Delivery Approach
              </span>
              <h3 className="mt-2 text-[24px] font-semibold tracking-[-0.025em] text-white sm:text-[28px]">
                From scoping to long-term operational care
              </h3>
            </div>
            <p className="max-w-[360px] text-[14px] leading-[1.6] text-[#98a2ad]">
              One accountable timeline connecting software teams, network engineers, procurement, and site execution.
            </p>
          </div>

          <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {/* Horizontal connecting spine on desktop */}
            <div
              className="pointer-events-none absolute left-3 right-3 top-[17px] hidden h-px bg-gradient-to-r from-sage-400/70 via-white/20 to-steel-400/70 lg:block"
              aria-hidden="true"
            />
            {APPROACH_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                className="group relative flex flex-col"
              >
                <div className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black font-mono text-[11.5px] font-semibold text-white transition-colors group-hover:border-sage-400 group-hover:text-sage-400">
                  {item.step}
                </div>
                <h4 className="mt-5 text-[17.5px] font-semibold tracking-[-0.015em] text-white">
                  {item.title}
                </h4>
                <p className="mt-2 text-[14px] leading-[1.62] text-[#98a2ad]">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Minimal open hairline Core Values band */}
        <div className="mt-24 border-y border-white/[0.1] py-12">
          <div className="mb-8 flex items-center justify-between">
            <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-white/55 uppercase">
              Core Values
            </span>
            <span className="font-mono text-[11px] text-white/35">05 Principles</span>
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_VALUES.map((val, idx) => (
              <div key={val.title} className="flex flex-col">
                <span className="font-mono text-[11px] text-sage-400/85 mb-2 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h4 className="text-[15.5px] font-semibold text-white">{val.title}</h4>
                <p className="mt-1.5 text-[13.5px] leading-[1.58] text-[#98a2ad]">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
