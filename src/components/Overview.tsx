'use client';

import { Compass, Layers, Target } from 'lucide-react';
import { motion } from 'motion/react';
import { APPROACH_STEPS, CORE_VALUES, VISION_MISSION } from '@/data/matrix';
import { MatrixLogo } from './MatrixLogo';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Overview() {
  return (
    <section
      id="overview"
      className="relative overflow-hidden bg-ivory py-24 sm:py-32 text-navy-800"
    >
      <div
        className="arch-grid-light pointer-events-none absolute inset-0 opacity-70"
        aria-hidden="true"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-steel-500/12 blur-[96px] animate-glow-drift"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-20 h-72 w-72 rounded-full bg-sage-500/12 blur-[96px] animate-glow-drift-delayed"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1180px] px-5 sm:px-8">
        {/* Top split: Overview + Vision/Mission */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="lg:col-span-6"
          >
            <div className="mb-7">
              <MatrixLogo tone="dark" showDescriptor />
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-navy-800/12 bg-white px-3.5 py-1 text-[12px] font-medium tracking-[0.04em] text-navy-800/80 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-sage-500" aria-hidden="true" />
              Company Overview
            </span>

            <h2 className="font-pixel mt-5 text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.02em] text-navy-800">
              Digital systems &amp; physical space, unified.
            </h2>

            <p className="mt-6 max-w-[540px] text-[16px] leading-[1.68] text-muted sm:text-[16.5px]">
              {VISION_MISSION.overview}
            </p>

            {/* Quick pillars line */}
            <div className="mt-8 flex flex-wrap gap-2">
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
                  className="inline-flex items-center rounded-full border border-navy-800/10 bg-white/85 px-3 py-1 text-[12.5px] font-medium text-navy-800/80"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="flex flex-col gap-4 lg:col-span-6"
          >
            <div className="rounded-2xl border border-navy-800/10 bg-white p-7 shadow-[0_10px_30px_rgba(16,38,62,0.04)]">
              <div className="flex items-center gap-2.5 text-sage-600">
                <Target className="h-4.5 w-4.5" strokeWidth={1.8} aria-hidden="true" />
                <span className="font-mono text-[11.5px] font-semibold tracking-[0.12em] uppercase">
                  Our Mission
                </span>
              </div>
              <p className="mt-3.5 text-[15px] leading-[1.65] text-navy-800/82">
                {VISION_MISSION.mission}
              </p>
            </div>

            <div className="rounded-2xl border border-steel-500/20 bg-ice-100/75 p-7">
              <div className="flex items-center gap-2.5 text-steel-600">
                <Compass className="h-4.5 w-4.5" strokeWidth={1.8} aria-hidden="true" />
                <span className="font-mono text-[11.5px] font-semibold tracking-[0.12em] uppercase">
                  Our Vision
                </span>
              </div>
              <p className="mt-3.5 text-[15px] leading-[1.65] text-navy-800/82">
                {VISION_MISSION.vision}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Approach horizontal hairline strip */}
        <div className="mt-20 border-t border-navy-800/10 pt-14">
          <div className="mb-9 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11.5px] font-semibold tracking-[0.12em] text-sage-600 uppercase">
                Delivery Approach
              </span>
              <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.02em] text-navy-800 sm:text-[26px]">
                From scoping to long-term operational care
              </h3>
            </div>
            <p className="max-w-[360px] text-[14px] leading-[1.55] text-muted">
              One accountable process connecting software teams, network engineers, procurement, and site execution.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACH_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                className="group relative border-t border-navy-800/15 pt-5"
              >
                <span
                  className="pointer-events-none absolute inset-x-0 -top-[1px] h-[2px] origin-left scale-x-0 bg-gradient-to-r from-sage-500 to-steel-500 transition-transform duration-300 group-hover:scale-x-100"
                  aria-hidden="true"
                />
                <span className="font-mono text-[12px] font-semibold text-steel-600">
                  {item.step}
                </span>
                <h4 className="mt-2 text-[17px] font-semibold tracking-[-0.01em] text-navy-800">
                  {item.title}
                </h4>
                <p className="mt-2 text-[14px] leading-[1.6] text-muted">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Core Values clean typographic row */}
        <div className="mt-20 rounded-2xl border border-navy-800/10 bg-white p-7 sm:p-9">
          <div className="mb-7 flex items-center gap-2 text-navy-800">
            <Layers className="h-4.5 w-4.5 text-sage-600" strokeWidth={1.8} aria-hidden="true" />
            <span className="font-mono text-[11.5px] font-semibold tracking-[0.12em] uppercase text-navy-800/75">
              Core Values
            </span>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_VALUES.map((val) => (
              <div key={val.title} className="flex flex-col">
                <span className="h-[2px] w-7 bg-sage-500/80 mb-3" aria-hidden="true" />
                <h4 className="text-[15px] font-semibold text-navy-800">{val.title}</h4>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-muted">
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
