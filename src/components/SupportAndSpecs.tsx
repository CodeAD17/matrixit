'use client';

import { useState } from 'react';
import { Check, ShieldCheck, Wind } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AMC_TIERS, TRUSTED_BRANDS } from '@/data/matrix';
import { AmbientNetworkCanvas } from './AmbientNetworkCanvas';

export function SupportAndSpecs({
  onSelectAmcInquiry,
}: {
  onSelectAmcInquiry: (serviceTitle: string) => void;
}) {
  const [mode, setMode] = useState<'hardware' | 'hvac'>('hardware');
  const plans = AMC_TIERS[mode];

  return (
    <section
      id="amc"
      className="relative overflow-hidden bg-[#07111c] py-24 sm:py-32 text-white"
    >
      {/* Subtle architectural dark grid + live connected-node network canvas */}
      <div className="arch-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />
      <AmbientNetworkCanvas className="opacity-70" />
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full opacity-22 blur-[96px] animate-glow-drift"
        style={{ background: '#699d62' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-20 -right-24 h-80 w-80 rounded-full opacity-22 blur-[96px] animate-glow-drift-delayed"
        style={{ background: '#5b8db1' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-[12px] font-medium tracking-[0.04em] text-mist uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-sage-400" aria-hidden="true" />
              Annual Maintenance Contracts
            </span>
            <h2 className="font-pixel mt-5 text-[clamp(2rem,3.6vw,3.05rem)] font-medium leading-[1.08] tracking-[-0.02em] text-white">
              Protected uptime, year-round.
            </h2>
            <p className="mt-4 max-w-[540px] text-[15.5px] leading-[1.6] text-white/70">
              Compare our IT hardware and air-conditioning AMC options—engineered to prevent unplanned downtime across offices, campuses, and facilities.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="AMC plan category"
            className="inline-flex w-fit rounded-full border border-white/12 bg-white/[0.05] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'hardware'}
              onClick={() => setMode('hardware')}
              className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400 ${
                mode === 'hardware' ? 'text-navy-900' : 'text-white/75 hover:text-white'
              }`}
            >
              {mode === 'hardware' && (
                <motion.span
                  layoutId="amc-toggle-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-white"
                />
              )}
              <ShieldCheck className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
              <span className="relative z-10">IT Hardware AMC</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'hvac'}
              onClick={() => setMode('hvac')}
              className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400 ${
                mode === 'hvac' ? 'text-navy-900' : 'text-white/75 hover:text-white'
              }`}
            >
              {mode === 'hvac' && (
                <motion.span
                  layoutId="amc-toggle-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-white"
                />
              )}
              <Wind className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
              <span className="relative z-10">AC &amp; HVAC AMC</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col justify-between rounded-3xl p-8 transition-colors ${
                  plan.highlighted
                    ? 'border border-sage-400/40 bg-gradient-to-b from-white/[0.08] to-white/[0.03] shadow-[0_24px_60px_rgba(0,0,0,0.28)]'
                    : 'border border-white/12 bg-white/[0.03]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-[11.5px] font-medium tracking-[0.04em] uppercase ${
                        plan.highlighted
                          ? 'bg-sage-500/20 text-sage-400 border border-sage-400/30'
                          : 'bg-white/[0.06] text-white/70 border border-white/12'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 text-[24px] font-semibold tracking-[-0.02em] text-white">
                    {plan.name}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-white/70">
                    {plan.summary}
                  </p>

                  <ul className="mt-7 space-y-3.5 border-t border-white/10 pt-6">
                    {plan.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-[14px] text-white/86">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage-500/20 text-sage-400">
                          <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectAmcInquiry(
                        mode === 'hardware'
                          ? 'IT Support, Maintenance & Cybersecurity'
                          : 'Air Conditioning & HVAC Solutions',
                      )
                    }
                    className={`w-full rounded-full px-5 py-3 text-[13.5px] font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400 ${
                      plan.highlighted
                        ? 'bg-white text-navy-900 hover:bg-mist'
                        : 'border border-white/20 bg-transparent text-white hover:bg-white/10'
                    }`}
                  >
                    Enquire for {plan.name.split(' ')[0]} plan
                  </button>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Technical specs note + OEM / material brands strip */}
        <div className="mt-20 border-t border-white/10 pt-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-mono text-[11.5px] tracking-[0.12em] text-steel-200/75 uppercase">
              OEM Warranty &amp; Material Ecosystem
            </span>
            <span className="text-[13px] text-white/55">
              24 / 22 / 18 Gauge GI · AutoCAD CFM/CMH Duct Design · Cat5e / Cat6 / Cat7 / Fibre
            </span>
          </div>

          <div
            className="marquee-wrap mt-7 overflow-hidden"
            style={{
              maskImage:
                'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
            }}
          >
            <div className="animate-marquee-fast flex w-max items-center gap-5 will-change-transform">
              {[...TRUSTED_BRANDS, ...TRUSTED_BRANDS].map((brand, idx) => (
                <span
                  key={`${brand}-${idx}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 font-mono text-[13px] font-medium tracking-[0.06em] text-white/75 transition-colors hover:border-sage-400/40 hover:text-white"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${idx % 2 === 0 ? 'bg-sage-400/80' : 'bg-steel-400/80'}`}
                    aria-hidden="true"
                  />
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
