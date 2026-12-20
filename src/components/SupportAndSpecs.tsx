'use client';

import { useState } from 'react';
import { ArrowRight, Check } from '@phosphor-icons/react';
import { AMC_TIERS } from '@/data/matrix';

interface SupportAndSpecsProps {
  onRequestQuote: (serviceTitle: string) => void;
}

export function SupportAndSpecs({ onRequestQuote }: SupportAndSpecsProps) {
  const [mode, setMode] = useState<'hardware' | 'hvac'>('hardware');
  const plans = AMC_TIERS[mode];

  return (
    <section
      id="amc"
      className="scroll-mt-16 bg-surface py-20 sm:py-28 text-ink"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-[640px]">
          <h2 className="text-[clamp(1.9rem,3.3vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
            Annual maintenance contracts
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] text-ink-secondary">
            Compare service coverage for IT hardware fleets and commercial or residential air conditioning systems.
          </p>
        </div>

        {/* Underline tab bar matching Services section */}
        <div
          role="tablist"
          aria-label="AMC category"
          className="mt-10 flex gap-7 border-b border-border"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'hardware'}
            onClick={() => setMode('hardware')}
            className={`-mb-[1px] border-b-2 pb-3 text-[14px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 ${
              mode === 'hardware'
                ? 'border-sage-600 text-ink'
                : 'border-transparent text-ink-muted hover:text-ink'
            }`}
          >
            IT Hardware AMC
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'hvac'}
            onClick={() => setMode('hvac')}
            className={`-mb-[1px] border-b-2 pb-3 text-[14px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 ${
              mode === 'hvac'
                ? 'border-sage-600 text-ink'
                : 'border-transparent text-ink-muted hover:text-ink'
            }`}
          >
            AC &amp; HVAC AMC
          </button>
        </div>

        {/* Flat architectural 2-column comparison grid with aligned baselines & pinned buttons */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-[6px] border p-7 sm:p-9 ${
                plan.recommended
                  ? 'border-sage-600/70 bg-canvas'
                  : 'border-border bg-surface'
              }`}
            >
              {/* Fixed-height header zone so feature lists start at identical Y position */}
              <div className="flex min-h-[126px] flex-col">
                <span
                  className={`w-fit rounded-[4px] px-2.5 py-1 text-[11.5px] font-semibold tracking-[0.02em] ${
                    plan.recommended
                      ? 'bg-sage-100 text-sage-700'
                      : 'bg-surface-subtle text-ink-secondary'
                  }`}
                >
                  {plan.tag}
                </span>

                <h3 className="mt-4 text-[22px] font-semibold tracking-[-0.02em] text-ink">
                  {plan.name}
                </h3>

                <p className="mt-2 text-[14.5px] leading-[1.6] text-ink-secondary">
                  {plan.summary}
                </p>
              </div>

              <ul className="mt-7 space-y-3 border-t border-border pt-6 flex-1">
                {plan.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[14.5px] leading-[1.5] text-ink-secondary"
                  >
                    <Check
                      size={16}
                      weight="bold"
                      className="mt-1 shrink-0 text-sage-600"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onRequestQuote(
                      mode === 'hardware'
                        ? 'IT Support, Maintenance & Cybersecurity'
                        : 'Air Conditioning & HVAC Solutions',
                    )
                  }
                  className={`inline-flex whitespace-nowrap items-center gap-2 rounded-[4px] px-5 py-2.5 text-[13.5px] font-medium transition-colors cursor-pointer active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 ${
                    plan.recommended
                      ? 'bg-navy-800 text-white hover:bg-navy-700'
                      : 'border border-border-strong bg-surface text-ink hover:bg-surface-subtle'
                  }`}
                >
                  <span>Request a quote</span>
                  <ArrowRight size={15} weight="regular" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
