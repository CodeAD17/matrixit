import {
  Briefcase,
  Buildings,
  Factory,
  FirstAid,
  GraduationCap,
  HardHat,
  House,
  Storefront,
  TerminalWindow,
} from '@phosphor-icons/react/dist/ssr';
import { INDUSTRIES, WHY_MATRIX } from '@/data/matrix';

const SECTOR_ICONS = [
  Briefcase,
  Buildings,
  TerminalWindow,
  GraduationCap,
  FirstAid,
  Storefront,
  HardHat,
  Factory,
  House,
];

export function WhyAndIndustries() {
  return (
    <section
      id="industries"
      className="scroll-mt-16 border-t border-border bg-canvas py-20 sm:py-28 text-ink"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Sectors served: left intro + 3x3 hairline grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-4">
            <h2 className="text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
              Sectors served
            </h2>
            <p className="mt-4 max-w-[38ch] text-[15.5px] leading-[1.62] text-ink-secondary">
              Supporting offices, campuses, clinics, retail floors, plants, and homes with software and on-site engineering.
            </p>
          </div>

          <ul className="grid grid-cols-1 border-t border-l border-border sm:grid-cols-3 lg:col-span-8">
            {INDUSTRIES.map((sector, idx) => {
              const Icon = SECTOR_ICONS[idx % SECTOR_ICONS.length];
              return (
                <li
                  key={sector}
                  className="flex flex-col justify-between gap-6 border-r border-b border-border bg-surface p-6 transition-colors hover:bg-canvas"
                >
                  <Icon
                    size={22}
                    weight="regular"
                    className="text-sage-600"
                    aria-hidden="true"
                  />
                  <span className="text-[15px] font-medium leading-snug text-ink">
                    {sector}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Why Matrix IT Solutions: flat 4x2 ruled ledger (zero boxes) */}
        <div className="mt-24 border-t border-border-strong/70 pt-16">
          <h2 className="max-w-[540px] text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
            Why businesses work with Matrix
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_MATRIX.map((item, idx) => (
              <div key={item.title} className="border-t border-border pt-4">
                <span className="font-mono text-[12px] font-medium text-ink-muted tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 text-[16px] font-semibold leading-snug text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-ink-secondary">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
