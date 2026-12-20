import { TRUSTED_BRANDS } from '@/data/matrix';

export function PartnersStrip() {
  return (
    <section
      aria-label="Hardware OEMs and material brands"
      className="border-y border-border bg-surface"
    >
      <div className="mx-auto max-w-[1360px] px-5 py-8 sm:px-8 lg:px-10">
        <p className="mb-5 text-[12.5px] font-medium text-ink-muted">
          OEM warranty coordination and cabling, GI sheet, and copper piping brands used across projects
        </p>
        <ul className="grid grid-cols-3 gap-x-6 gap-y-4 sm:grid-cols-4 md:grid-cols-6">
          {TRUSTED_BRANDS.map((brand) => (
            <li
              key={brand}
              className="flex items-center border-l border-border pl-3.5 text-[14px] font-semibold tracking-[0.02em] text-ink-secondary"
            >
              {brand}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
