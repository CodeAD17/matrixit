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
      className="relative bg-black py-24 sm:py-32 text-white border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-[500px]">
            <div className="mb-4 inline-flex items-center gap-2 font-mono text-[11.5px] font-medium tracking-[0.16em] text-steel-400 uppercase">
              <span className="h-[6px] w-[6px] rounded-full bg-steel-400" aria-hidden="true" />
              Eight Core Verticals
            </div>
            <h2 className="font-pixel text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.06] tracking-[-0.02em] text-white">
              Complete capabilities.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.65] text-[#98a2ad]">
              Explore every technology, digital growth, procurement, interior, and climate-control service delivered under Matrix IT Solutions.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter service verticals"
            className="flex w-fit max-w-full flex-wrap items-center gap-1 rounded-2xl border border-white/[0.12] bg-[#080808] p-1.5 sm:flex-nowrap sm:rounded-full shrink-0"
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
                    selected ? 'text-black' : 'text-white/70 hover:text-white'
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

        <div className="mt-14 hidden lg:grid lg:grid-cols-12 lg:gap-10 items-start">
          {/* Sleek left hairline index with animated sage accent rail */}
          <div className="lg:col-span-5 flex flex-col border-t border-white/[0.09]">
            {filtered.map((item) => {
              const isActive = item.id === activeService.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onActiveIdChange(item.id)}
                  className={`group relative flex w-full items-start justify-between gap-4 border-b border-white/[0.09] px-4 py-5 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sage-400 ${
                    isActive ? 'bg-[#090909]' : 'hover:bg-[#060606]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="service-active-rail"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                      className="absolute left-0 inset-y-2 w-[2px] rounded-full bg-sage-400"
                      aria-hidden="true"
                    />
                  )}
                  <div className="flex items-start gap-4">
                    <span
                      className={`font-mono mt-0.5 text-[12px] font-semibold tabular-nums transition-colors ${
                        isActive ? 'text-sage-400' : 'text-white/35 group-hover:text-white/65'
                      }`}
                    >
                      {item.number}
                    </span>
                    <div>
                      <h3
                        className={`text-[15.5px] font-semibold leading-snug tracking-[-0.01em] transition-colors ${
                          isActive ? 'text-white' : 'text-white/74 group-hover:text-white'
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-[1.45] text-[#8d97a3]">
                        {item.tagline}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`mt-1 h-4 w-4 shrink-0 transition-all ${
                      isActive
                        ? 'translate-x-0 text-sage-400 opacity-100'
                        : '-translate-x-1 text-white/35 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Monumental matte pitch-black detail showcase with precision corner ticks */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeService.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-3xl border border-white/[0.12] bg-[#080808]"
              >
                <div className="relative aspect-[16/8.4] w-full overflow-hidden bg-black">
                  <motion.img
                    key={activeService.image}
                    src={activeService.image}
                    alt={activeService.imageAlt}
                    initial={{ scale: 1.06, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to top, #080808 0%, rgba(8,8,8,0.42) 45%, rgba(0,0,0,0.06) 100%)',
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-7">
                    <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-sage-400 uppercase">
                      Service {activeService.number} / 08
                    </span>
                    <h3 className="mt-1.5 text-[24px] font-semibold leading-tight tracking-[-0.025em] text-white">
                      {activeService.title}
                    </h3>
                  </div>
                </div>

                <div className="p-7 sm:p-8 pt-5">
                  <p className="text-[15px] leading-[1.68] text-[#b4bcc5]">
                    {activeService.description}
                  </p>

                  {activeService.metaNote && (
                    <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-black px-3.5 py-1 font-mono text-[11.5px] text-steel-200">
                      <span className="h-1.5 w-1.5 rounded-full bg-steel-400" aria-hidden="true" />
                      {activeService.metaNote}
                    </div>
                  )}

                  <div className="mt-7 grid grid-cols-1 gap-x-7 gap-y-4 border-t border-white/[0.1] pt-6 sm:grid-cols-2">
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
                          <div className="mt-0.5 text-[12.8px] leading-[1.5] text-[#98a2ad]">
                            {h.detail}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-white/[0.1] pt-5">
                    <span className="text-[12.5px] text-white/45">
                      Tailored scope &amp; deployment across Lucknow &amp; PAN-India
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectServiceForInquiry(activeService.title)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-black transition-colors hover:bg-mist cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400"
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
                className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#080808]"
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
                      <p className="mt-0.5 text-[12.5px] text-[#98a2ad]">
                        {item.tagline}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-white/55 transition-transform duration-200 ${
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
                      <div className="border-t border-white/[0.08] px-5 pb-5 pt-4">
                        <div className="aspect-[16/9] overflow-hidden rounded-xl bg-black">
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p className="mt-4 text-[14px] leading-[1.6] text-[#b4bcc5]">
                          {item.description}
                        </p>
                        {item.metaNote && (
                          <p className="mt-3 rounded-lg border border-white/[0.12] bg-black px-3 py-1.5 text-[12px] font-mono text-steel-200">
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
                                <div className="text-[12.5px] leading-[1.45] text-[#98a2ad]">
                                  {h.detail}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectServiceForInquiry(item.title)}
                          className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-black"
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
