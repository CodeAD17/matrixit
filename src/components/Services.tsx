'use client';

import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  SERVICES,
  SERVICE_GROUPS,
  type ServiceGroup,
  type ServiceItem,
} from '@/data/matrix';

interface ServicesProps {
  activeId: string;
  onActiveIdChange: (id: string) => void;
  onSelectServiceForInquiry: (serviceTitle: string) => void;
}

export function Services({
  activeId,
  onActiveIdChange,
  onSelectServiceForInquiry,
}: ServicesProps) {
  const [group, setGroup] = useState<'all' | ServiceGroup>('all');

  const filtered = useMemo(() => {
    if (group === 'all') return SERVICES;
    return SERVICES.filter((s) => s.group === group);
  }, [group]);

  const activeService: ServiceItem =
    filtered.find((s) => s.id === activeId) ?? filtered[0];

  const handleGroupChange = (nextGroup: 'all' | ServiceGroup) => {
    setGroup(nextGroup);
    const nextList =
      nextGroup === 'all'
        ? SERVICES
        : SERVICES.filter((s) => s.group === nextGroup);
    if (!nextList.some((s) => s.id === activeId) && nextList[0]) {
      onActiveIdChange(nextList[0].id);
    }
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#060f1a] py-24 sm:py-32 text-white border-t border-white/10"
    >
      {/* Dimensional frosted-glass subsurface atmosphere */}
      <div
        className="arch-grid-dark pointer-events-none absolute inset-0 opacity-65"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 top-1/4 h-[460px] w-[460px] rounded-full bg-steel-500/22 blur-[130px] animate-glow-drift"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 bottom-16 h-[440px] w-[440px] rounded-full bg-sage-500/22 blur-[130px] animate-glow-drift-delayed"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-[500px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-[#0b1726] px-3.5 py-1 text-[12px] font-medium tracking-[0.04em] text-mist uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-steel-400" aria-hidden="true" />
              Eight Core Verticals
            </span>
            <h2 className="font-pixel mt-5 text-[clamp(2rem,3.5vw,3rem)] font-medium leading-[1.08] tracking-[-0.02em] text-white">
              Complete capabilities.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.6] text-white/70">
              Explore every technology, digital growth, procurement, interior, and climate-control service delivered under Matrix IT Solutions.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter service verticals"
            className="glass-panel flex w-fit max-w-full flex-wrap items-center gap-1 rounded-2xl p-1.5 sm:flex-nowrap sm:rounded-full shrink-0"
          >
            {SERVICE_GROUPS.map((tab) => {
              const selected = group === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => handleGroupChange(tab.id)}
                  className={`relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-[12.5px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400 ${
                    selected
                      ? 'text-navy-900'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="service-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-white"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 hidden lg:grid lg:grid-cols-12 lg:gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col gap-2">
            {filtered.map((item) => {
              const isActive = item.id === activeService.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onActiveIdChange(item.id)}
                  className={`group relative flex w-full items-start justify-between gap-4 rounded-2xl px-4 py-4 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400 ${
                    isActive
                      ? 'glass-panel border-sage-400/35'
                      : 'border border-transparent hover:border-white/12 hover:bg-white/[0.04]'
                  }`}
                >
                  {isActive && (
                    <span
                      className="absolute left-0 top-3.5 bottom-3.5 w-[3px] rounded-full bg-sage-400"
                      aria-hidden="true"
                    />
                  )}
                  <div className="flex items-start gap-3.5 pl-1.5">
                    <span
                      className={`font-mono mt-0.5 text-[12px] font-semibold tabular-nums transition-colors ${
                        isActive ? 'text-sage-400' : 'text-white/40 group-hover:text-white/70'
                      }`}
                    >
                      {item.number}
                    </span>
                    <div>
                      <h3
                        className={`text-[15.5px] font-semibold leading-snug tracking-[-0.01em] transition-colors ${
                          isActive ? 'text-white' : 'text-white/78 group-hover:text-white'
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-[1.45] text-white/55">
                        {item.tagline}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`mt-1 h-4 w-4 shrink-0 transition-all ${
                      isActive
                        ? 'translate-x-0 text-sage-400 opacity-100'
                        : '-translate-x-1 text-white/40 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeService.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="glass-panel-strong overflow-hidden rounded-3xl"
              >
                <div className="relative aspect-[16/8.2] w-full overflow-hidden bg-navy-950">
                  <motion.img
                    key={activeService.image}
                    src={activeService.image}
                    alt={activeService.imageAlt}
                    initial={{ scale: 1.07, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(6,15,26,0.92) 0%, rgba(6,15,26,0.28) 55%, rgba(6,15,26,0.08) 100%)',
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                    <div>
                      <span className="font-mono text-[11.5px] font-semibold tracking-[0.12em] text-sage-400 uppercase">
                        Service {activeService.number} / 08
                      </span>
                      <h3 className="mt-1 text-[23px] font-semibold leading-tight tracking-[-0.02em] text-white">
                        {activeService.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="p-7 sm:p-8">
                  <p className="text-[15px] leading-[1.65] text-white/80">
                    {activeService.description}
                  </p>

                  {activeService.metaNote && (
                    <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-steel-400/30 bg-[#102438] px-3.5 py-1 text-[12px] font-medium text-mist">
                      <span className="h-1.5 w-1.5 rounded-full bg-steel-400" aria-hidden="true" />
                      {activeService.metaNote}
                    </div>
                  )}

                  <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-white/12 pt-6 sm:grid-cols-2">
                    {activeService.highlights.map((h) => (
                      <div key={h.label} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage-400"
                          aria-hidden="true"
                        />
                        <div>
                          <div className="text-[13.5px] font-semibold text-white">
                            {h.label}
                          </div>
                          <div className="mt-0.5 text-[12.8px] leading-[1.48] text-white/62">
                            {h.detail}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-white/12 pt-5">
                    <span className="text-[12.5px] text-white/55">
                      Tailored scope &amp; deployment across Lucknow &amp; PAN-India projects
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectServiceForInquiry(activeService.title)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-navy-900 transition-colors hover:bg-mist cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400"
                    >
                      <span>Request quote</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 lg:hidden">
          {filtered.map((item) => {
            const open = item.id === activeService.id;
            return (
              <div
                key={item.id}
                className="glass-panel overflow-hidden rounded-2xl"
              >
                <button
                  type="button"
                  onClick={() => onActiveIdChange(item.id)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <div className="flex items-start gap-3">
                    <span className="font-mono mt-0.5 text-[12px] font-semibold text-sage-400">
                      {item.number}
                    </span>
                    <div>
                      <h3 className="text-[15px] font-semibold text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[12.5px] text-white/60">
                        {item.tagline}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-white/60 transition-transform duration-200 ${
                      open ? 'rotate-180 text-sage-400' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-white/12 px-5 pb-5 pt-4">
                        <div className="aspect-[16/9] overflow-hidden rounded-xl bg-navy-950">
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p className="mt-4 text-[14px] leading-[1.6] text-white/80">
                          {item.description}
                        </p>
                        {item.metaNote && (
                          <p className="mt-3 rounded-lg border border-steel-400/30 bg-steel-500/15 px-3 py-1.5 text-[12px] font-medium text-mist">
                            {item.metaNote}
                          </p>
                        )}
                        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {item.highlights.map((h) => (
                            <div key={h.label} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage-400" />
                              <div>
                                <div className="text-[13px] font-semibold text-white">
                                  {h.label}
                                </div>
                                <div className="text-[12.5px] leading-[1.45] text-white/62">
                                  {h.detail}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectServiceForInquiry(item.title)}
                          className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-navy-900"
                        >
                          <span>Request quote</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
