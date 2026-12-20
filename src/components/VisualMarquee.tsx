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
      className="relative overflow-hidden bg-black py-16 sm:py-20 text-white"
    >
      <div className="mx-auto mb-8 flex max-w-[1180px] items-end justify-between gap-4 px-5 sm:px-8">
        <div>
          <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-sage-400 uppercase">
            Matrix IT Solutions · End-to-End Delivery
          </span>
          <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.025em] text-white sm:text-[26px]">
            Eight disciplines working as one system
          </h3>
        </div>
        <span className="hidden font-mono text-[11.5px] text-white/40 sm:inline-block">
          Hover to pause · Click to inspect
        </span>
      </div>

      <div
        className="marquee-wrap relative w-full overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
        }}
      >
        <div className="animate-marquee flex w-max gap-5 px-2.5 will-change-transform">
          {track.map((item, idx) => (
            <button
              key={`${item.id}-${idx}`}
              type="button"
              onClick={() => onJumpToService(item.id)}
              className="group relative flex w-[290px] shrink-0 flex-col overflow-hidden rounded-2xl border border-white/[0.11] bg-[#080808] text-left transition-all duration-300 hover:-translate-y-1 hover:border-sage-400/55 sm:w-[340px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.18) 55%, rgba(0,0,0,0.04) 100%)',
                  }}
                />
                <span className="absolute left-3.5 top-3 rounded-full border border-white/18 bg-black/85 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold tracking-[0.06em] text-sage-400">
                  {item.number}
                </span>
                <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-black/85 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
              <div className="p-4 border-t border-white/[0.08]">
                <div className="text-[14.5px] font-semibold leading-snug text-white">
                  {item.shortTitle}
                </div>
                <div className="mt-1 line-clamp-1 text-[12px] text-[#98a2ad]">
                  {item.tagline}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
