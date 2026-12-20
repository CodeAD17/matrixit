'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, X } from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'motion/react';
import {
  SERVICES,
  SERVICE_GROUPS,
  type ServiceGroup,
  type ServiceItem,
} from '@/data/matrix';

interface ServicesProps {
  drawerServiceId: string | null;
  onOpenDrawer: (id: string | null) => void;
  onRequestQuote: (serviceTitle: string) => void;
}

const BENTO_SPANS = [
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-5',
  'lg:col-span-7',
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-5',
  'lg:col-span-7',
];

export function Services({
  drawerServiceId,
  onOpenDrawer,
  onRequestQuote,
}: ServicesProps) {
  const [group, setGroup] = useState<'all' | ServiceGroup>('all');

  const filtered = useMemo(() => {
    if (group === 'all') return SERVICES;
    return SERVICES.filter((s) => s.group === group);
  }, [group]);

  const activeService: ServiceItem | null = useMemo(
    () => SERVICES.find((s) => s.id === drawerServiceId) ?? null,
    [drawerServiceId],
  );

  useEffect(() => {
    if (!activeService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenDrawer(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeService, onOpenDrawer]);

  return (
    <section
      id="services"
      className="scroll-mt-16 bg-canvas py-20 sm:py-28 text-ink"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Stacked, focused header (no eyebrow spam, no split filler paragraph) */}
        <div className="max-w-[680px]">
          <h2 className="text-[clamp(1.9rem,3.3vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
            Eight service divisions
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] text-ink-secondary">
            Select any division to view deliverables, technical standards, and supported hardware.
          </p>
        </div>

        {/* Clean underline category filter tabs */}
        <div
          role="tablist"
          aria-label="Filter service divisions"
          className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-b border-border"
        >
          {SERVICE_GROUPS.map((tab) => {
            const selected = group === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setGroup(tab.id)}
                className={`relative -mb-[1px] whitespace-nowrap border-b-2 pb-3 text-[14px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 ${
                  selected
                    ? 'border-sage-600 text-ink'
                    : 'border-transparent text-ink-muted hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Asymmetric photographic grid (exact cell counts, zero empty gaps) */}
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-12">
          {filtered.map((item, idx) => {
            const spanClass =
              group === 'all' ? BENTO_SPANS[idx] ?? 'lg:col-span-6' : 'lg:col-span-6';
            const isWide = group === 'all' && spanClass === 'lg:col-span-7';
            return (
              <article
                key={item.id}
                className={`group flex flex-col ${spanClass}`}
              >
                <button
                  type="button"
                  onClick={() => onOpenDrawer(item.id)}
                  className="flex h-full w-full flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 rounded-[6px]"
                >
                  <div
                    className={`relative w-full overflow-hidden rounded-[6px] border border-border bg-surface-subtle ${
                      isWide ? 'aspect-[16/9]' : 'aspect-[16/10]'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="mt-4 flex flex-1 flex-col justify-between border-t border-border pt-3.5">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[12px] font-medium text-sage-700 tabular-nums">
                          {item.number}
                        </span>
                        <ArrowUpRight
                          size={16}
                          weight="regular"
                          className="text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-1.5 text-[19px] font-semibold leading-snug tracking-[-0.02em] text-ink group-hover:text-sage-700 transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 max-w-[54ch] text-[14.5px] leading-[1.58] text-ink-secondary">
                        {item.summary}
                      </p>
                    </div>

                    <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-muted group-hover:text-ink">
                      <span>View deliverables</span>
                      <ArrowRight size={14} weight="regular" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Accessible slide-over specification drawer */}
      <AnimatePresence>
        {activeService && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-drawer-title"
            className="fixed inset-0 z-50 flex justify-end"
          >
            <motion.button
              type="button"
              aria-label="Close service details"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => onOpenDrawer(null)}
              className="fixed inset-0 bg-navy-950/45 cursor-pointer"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-full max-w-[620px] flex-col overflow-y-auto border-l border-border bg-surface text-ink"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-surface/95 px-6 py-4 backdrop-blur-sm">
                <span className="font-mono text-[12px] font-medium text-sage-700 tabular-nums">
                  Division {activeService.number} / 08
                </span>
                <button
                  type="button"
                  onClick={() => onOpenDrawer(null)}
                  aria-label="Close details panel"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-border text-ink transition-colors hover:bg-surface-subtle cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
                >
                  <X size={18} weight="regular" />
                </button>
              </div>

              <div className="p-6 sm:p-8 flex-1">
                <div className="aspect-[16/9] w-full overflow-hidden rounded-[6px] border border-border bg-surface-subtle">
                  <img
                    src={activeService.image}
                    alt={activeService.imageAlt}
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                <h3
                  id="service-drawer-title"
                  className="mt-6 text-[24px] font-semibold leading-tight tracking-[-0.025em] text-ink sm:text-[28px]"
                >
                  {activeService.title}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.65] text-ink-secondary">
                  {activeService.description}
                </p>

                {activeService.specNote && (
                  <p className="mt-4 border-l-2 border-sage-600 pl-3.5 text-[13.5px] font-medium text-ink">
                    {activeService.specNote}
                  </p>
                )}

                <div className="mt-8 border-t border-border pt-6">
                  <h4 className="text-[13px] font-semibold text-ink">
                    Included capabilities
                  </h4>
                  <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                    {activeService.highlights.map((h) => (
                      <li key={h.label} className="flex items-start gap-2.5">
                        <Check
                          size={16}
                          weight="bold"
                          className="mt-0.5 shrink-0 text-sage-600"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-[14px] font-semibold text-ink">
                            {h.label}
                          </p>
                          <p className="mt-0.5 text-[13px] leading-[1.5] text-ink-muted">
                            {h.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="sticky bottom-0 flex items-center justify-between gap-4 border-t border-border bg-surface px-6 py-4 sm:px-8">
                <button
                  type="button"
                  onClick={() => onOpenDrawer(null)}
                  className="text-[13.5px] font-medium text-ink-muted hover:text-ink cursor-pointer"
                >
                  Back to overview
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = activeService.title;
                    onOpenDrawer(null);
                    onRequestQuote(title);
                  }}
                  className="inline-flex whitespace-nowrap items-center gap-2 rounded-[4px] bg-navy-800 px-5 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:bg-navy-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
                >
                  <span>Request a quote</span>
                  <ArrowRight size={15} weight="regular" aria-hidden="true" />
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
