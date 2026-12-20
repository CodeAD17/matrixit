'use client';

import { useRef, useState } from 'react';
import {
  ArrowDown,
  Building2,
  Cpu,
  Layers,
  Pause,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { HeroWaveShader } from './HeroWaveShader';
import { MatrixGlyphField } from './MatrixGlyphField';
import { MatrixMark } from './MatrixLogo';
import { BRAND, HERO_METRICS } from '@/data/matrix';

const METRIC_ICONS = {
  layers: Layers,
  shield: ShieldCheck,
  cpu: Cpu,
  building: Building2,
} as const;

export function Hero() {
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Subtle GPU scroll-linked parallax depth
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.12]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const metricY = useTransform(scrollYProgress, [0, 1], [0, -20]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-navy-950 text-white"
    >
      {/* Live WebGL sculpted horizon wave (falls back cleanly to hero-wave.jpg) */}
      <motion.div
        style={{ scale: bgScale }}
        className="pointer-events-none absolute inset-0 origin-center will-change-transform"
        aria-hidden="true"
      >
        <HeroWaveShader paused={paused} />
        {/* Very light vignette framing for crisp foreground contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(220,232,240,0.03) 0%, rgba(6,14,24,0.06) 40%, rgba(4,10,18,0.34) 76%, rgba(4,9,16,0.82) 100%)',
          }}
        />
        <div className="matrix-grain absolute inset-0 opacity-20" />
      </motion.div>

      {/* Flowing Matrix glyph streams + diagonal shimmer + cursor glow */}
      <MatrixGlyphField paused={paused} />

      {/* Subtle ambient rim orbs pulsing softly on left sage & right steel flanks */}
      <div
        className={`pointer-events-none absolute left-[-6%] top-[36%] h-64 w-64 rounded-full bg-sage-500/25 blur-[90px] ${
          paused ? '' : 'animate-glow-drift'
        }`}
        aria-hidden="true"
      />
      <div
        className={`pointer-events-none absolute right-[-6%] top-[34%] h-64 w-64 rounded-full bg-steel-500/25 blur-[90px] ${
          paused ? '' : 'animate-glow-drift-delayed'
        }`}
        aria-hidden="true"
      />

      {/* Top spacer matching floating pill header */}
      <div className="h-24 shrink-0 sm:h-28" aria-hidden="true" />

      {/* Center hero stack with scroll parallax */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-[960px] flex-col items-center px-5 pt-4 pb-10 text-center will-change-transform sm:px-8 sm:pt-10"
      >
        {/* Prominent Matrix IT Solutions brand badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/18 bg-[#0c1724]/88 py-1.5 pl-2 pr-4 shadow-[0_10px_28px_rgba(4,10,18,0.38)] backdrop-blur-md"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white">
            <MatrixMark className="h-[18px] w-[18px]" strokeColor="#FFFFFF" tone="dark" />
          </span>
          <span className="text-[12.5px] font-semibold tracking-[0.02em] text-white">
            {BRAND.name}
          </span>
          <span className="h-3 w-px bg-white/22" aria-hidden="true" />
          <span className="hidden text-[12px] font-medium text-sage-400 sm:inline">
            IT &amp; Infrastructure · Lucknow
          </span>
          <span className="text-[12px] font-medium text-sage-400 sm:hidden">
            Lucknow
          </span>
        </motion.div>

        {/* Crisp Geist Pixel Square display headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="font-pixel text-[clamp(2.3rem,5.7vw,4.75rem)] font-medium leading-[1.05] tracking-[-0.02em] text-white [text-shadow:0_8px_40px_rgba(4,10,18,0.52)]"
        >
          Intelligent systems
          <br />
          built for growth.
        </motion.h1>

        {/* Crisp supporting copy */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-[640px] text-balance text-[15.5px] font-normal leading-[1.58] text-white/88 sm:text-[17px]"
        >
          Matrix IT Solutions delivers custom software, enterprise integration, structured cabling, hardware AMC, and turnkey workspaces under one roof.
        </motion.p>

        {/* Single crisp white pill CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8"
        >
          <a
            href="#services"
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-white px-7 py-3.5 text-[14px] font-semibold text-navy-800 shadow-[0_14px_34px_rgba(4,10,18,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
          >
            <span>Explore solutions</span>
          </a>
        </motion.div>
      </motion.div>

      {/* Bottom 4-column metric bar + ambient corner controls */}
      <div className="relative z-10 w-full px-5 pb-8 pt-6 sm:px-8 sm:pb-10">
        <motion.div
          style={{ y: metricY }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto grid max-w-[860px] grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4 sm:gap-8"
        >
          {HERO_METRICS.map((item) => {
            const Icon = METRIC_ICONS[item.icon];
            return (
              <div
                key={item.label}
                className="group flex flex-col items-center text-center"
              >
                <Icon
                  className="mb-2.5 h-[22px] w-[22px] text-white/80 transition-colors group-hover:text-sage-400"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="text-[28px] font-semibold leading-none tracking-[-0.02em] text-white tabular-nums sm:text-[31px]">
                  {item.value}
                </span>
                <span className="mt-2 text-[12.5px] font-normal text-white/64">
                  {item.label}
                </span>
              </div>
            );
          })}
        </motion.div>

        {/* Bottom-left ambient motion toggle */}
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Resume background animation' : 'Pause background animation'}
          title={paused ? 'Resume animation' : 'Pause animation'}
          className="absolute bottom-6 left-5 hidden h-10 w-10 items-center justify-center rounded-full border border-white/22 bg-white/[0.08] text-white/85 backdrop-blur-sm transition-colors hover:bg-white/[0.16] hover:text-white sm:flex sm:left-7 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400"
        >
          {paused ? (
            <Play className="h-3.5 w-3.5 translate-x-[0.5px]" strokeWidth={1.8} />
          ) : (
            <Pause className="h-3.5 w-3.5" strokeWidth={1.8} />
          )}
        </button>

        {/* Bottom-right scroll cue button */}
        <a
          href="#overview"
          aria-label="Scroll to company overview"
          className="absolute bottom-6 right-5 hidden h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/[0.06] text-white/95 backdrop-blur-sm transition-all hover:border-white/70 hover:bg-white/[0.16] hover:text-white sm:flex sm:right-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400"
        >
          <ArrowDown className="h-4 w-4" strokeWidth={1.7} />
        </a>
      </div>
    </section>
  );
}
