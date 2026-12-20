'use client';

import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/data/matrix';

interface VisualMarqueeProps {
  onJumpToService: (serviceId: string) => void;
}

export function VisualMarquee({ onJumpToService }: VisualMarqueeProps) {
  const track = [...SERVICES, ...SERVICES];

  return (
    <section
      aria-label="Visual capabilities gallery"
      className="relative overflow-hidden bg-navy-950 py-14 sm:py-18 text-white border-y border-white/10"
    >
      <div
        className="pointer-events-none absolute left-1/4 top-0 h-44 w-72 rounded-full bg-sage-500/18 blur-[80px] animate-glow-drift"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-1/4 bottom-0 h-44 w-72 rounded-full bg-steel-500/18 blur-[80px] animate-glow-drift-delayed"
        aria-hidden="true"
      />

      <div className="relative mx-auto mb-7 flex max-w-[1180px] items-end justify-between gap-4 px-5 sm:px-8">
        <div>
          <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-sage-400 uppercase">
            Matrix IT Solutions · End-to-End Delivery
          </span>
          <h3 className="mt-1.5 text-[20px] font-semibold tracking-[-0.02em] text-white sm:text-[23px]">
            Eight disciplines working as one system
          </h3>
        </div>
        <span className="hidden font-mono text-[11.5px] text-white/45 sm:inline-block">
          Hover to pause · Click any card to inspect
        </span>
      </div>

      <div
        className="marquee-wrap relative w-full overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
        }}
      >
        <div className="animate-marquee flex w-max gap-5 px-2.5 will-change-transform">
          {track.map((item, idx) => (
            <button
              key={`${item.id}-${idx}`}
              type="button"
              onClick={() => onJumpToService(item.id)}
              className="group relative flex w-[280px] shrink-0 flex-col overflow-hidden rounded-2xl border border-white/12 bg-white/[0.04] text-left transition-all duration-300 hover:-translate-y-1 hover:border-sage-400/50 hover:bg-white/[0.07] sm:w-[330px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-900">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(5,12,21,0.88) 0%, rgba(5,12,21,0.18) 55%, rgba(5,12,21,0.04) 100%)',
                  }}
                />
                <span className="absolute left-3.5 top-3 rounded-full border border-white/20 bg-navy-950/75 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold tracking-[0.06em] text-sage-400 backdrop-blur-sm">
                  {item.number}
                </span>
                <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-navy-950/60 text-white/80 opacity-0 transition-all duration-200 group-hover:opacity-100 backdrop-blur-sm">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <div className="text-[14.5px] font-semibold leading-snug text-white">
                    {item.shortTitle}
                  </div>
                  <div className="mt-0.5 line-clamp-1 text-[12px] text-white/68">
                    {item.tagline}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
