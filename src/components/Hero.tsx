'use client';

import { useEffect, useState } from 'react';
import { ArrowRight } from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND, HERO_FRAMES } from '@/data/matrix';

interface HeroProps {
  onOpenServiceById: (id: string) => void;
}

export function Hero({ onOpenServiceById }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_FRAMES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const active = HERO_FRAMES[activeIndex];

  return (
    <section
      id="top"
      className="relative bg-canvas text-ink"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:min-h-[calc(100dvh-68px)] lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-10 lg:py-12">
        {/* Left editorial copy column (max 4 elements) */}
        <div className="flex flex-col items-start lg:col-span-5">
          <p className="font-mono text-[12px] font-medium tracking-[0.14em] text-sage-700 uppercase">
            {BRAND.city}
          </p>

          <h1 className="mt-4 max-w-[15ch] text-balance text-[clamp(2.35rem,4.3vw,3.9rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink">
            Software, networks, and workspaces built by one team.
          </h1>

          <p className="mt-5 max-w-[44ch] text-[16px] leading-[1.62] text-ink-secondary">
            {BRAND.name} handles custom software, structured cabling, hardware AMC, modular interiors, and HVAC contracting from Rajajipuram, Lucknow.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="#services"
              className="inline-flex whitespace-nowrap items-center justify-center rounded-[4px] bg-navy-800 px-6 py-3 text-[14px] font-medium text-white transition-colors hover:bg-navy-700 active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 focus-visible:ring-offset-2"
            >
              Explore services
            </a>
            <a
              href="#contact"
              className="group inline-flex whitespace-nowrap items-center gap-1.5 text-[14px] font-medium text-ink underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-sage-600 hover:text-sage-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 rounded-[4px]"
            >
              <span>Request a quote</span>
              <ArrowRight
                size={15}
                weight="regular"
                className="transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Right full-height architectural photography switcher */}
        <div
          className="lg:col-span-7"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-border bg-navy-900 sm:aspect-[16/10] lg:aspect-[16/11]">
            <AnimatePresence mode="wait">
              <motion.img
                key={active.id}
                src={active.image}
                alt={active.alt}
                initial={{ opacity: 0.25, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full object-cover object-center"
              />
            </AnimatePresence>

            {/* Restrained bottom scrim for legible photo caption */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
              style={{
                background:
                  'linear-gradient(to top, rgba(10,24,38,0.88) 0%, rgba(10,24,38,0.42) 60%, transparent 100%)',
              }}
              aria-hidden="true"
            />

            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
              <button
                type="button"
                onClick={() => onOpenServiceById(active.id)}
                className="group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-[4px] cursor-pointer"
              >
                <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-white/75">
                  {active.code} / 04 · {active.label}
                </span>
                <p className="mt-1 max-w-[46ch] text-[14px] font-medium leading-snug text-white group-hover:underline underline-offset-4 sm:text-[15px]">
                  {active.caption}
                </p>
              </button>
            </div>
          </div>

          {/* Flat hairline discipline selector below image */}
          <div
            role="tablist"
            aria-label="Featured capabilities"
            className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {HERO_FRAMES.map((frame, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={frame.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex flex-col border-t-2 pt-2.5 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 ${
                    selected
                      ? 'border-sage-600 text-ink'
                      : 'border-border text-ink-muted hover:border-border-strong hover:text-ink-secondary'
                  }`}
                >
                  <span className="font-mono text-[11px] font-medium tabular-nums">
                    {frame.code}
                  </span>
                  <span className="mt-0.5 text-[13px] font-medium leading-snug">
                    {frame.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
