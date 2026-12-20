import { APPROACH_STEPS, CORE_VALUES, OVERVIEW_COPY } from '@/data/matrix';
import { MatrixLogo } from './MatrixLogo';

export function Overview() {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-y border-border bg-surface-subtle py-20 sm:py-28 text-ink"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left column: brand lockup, intro, mission & vision without card soup */}
          <div className="lg:col-span-6">
            <MatrixLogo tone="dark" showDescriptor />

            <h2 className="mt-8 text-[clamp(1.85rem,3vw,2.6rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
              One team across software, IT, and site infrastructure
            </h2>

            <p className="mt-5 max-w-[58ch] text-[15.5px] leading-[1.68] text-ink-secondary">
              {OVERVIEW_COPY.intro}
            </p>

            <div className="mt-10 grid grid-cols-1 gap-8 border-t border-border-strong/70 pt-8 sm:grid-cols-2">
              <div>
                <h3 className="text-[13px] font-semibold text-ink">Mission</h3>
                <p className="mt-2 text-[14.5px] leading-[1.62] text-ink-secondary">
                  {OVERVIEW_COPY.mission}
                </p>
              </div>
              <div>
                <h3 className="text-[13px] font-semibold text-ink">Vision</h3>
                <p className="mt-2 text-[14.5px] leading-[1.62] text-ink-secondary">
                  {OVERVIEW_COPY.vision}
                </p>
              </div>
            </div>
          </div>

          {/* Right column: 4-step delivery ledger */}
          <div className="lg:col-span-6 lg:border-l lg:border-border lg:pl-14">
            <h3 className="text-[15px] font-semibold text-ink">
              How projects are delivered
            </h3>
            <ol className="mt-6 space-y-6">
              {APPROACH_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="grid grid-cols-[40px_1fr] gap-4 border-t border-border pt-5 first:border-t-0 first:pt-0"
                >
                  <span className="font-mono text-[13px] font-medium text-sage-700 tabular-nums pt-0.5">
                    {item.step}
                  </span>
                  <div>
                    <h4 className="text-[16px] font-semibold tracking-[-0.015em] text-ink">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-[14.5px] leading-[1.6] text-ink-secondary">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Core values horizontal hairline row */}
        <div className="mt-20 border-t border-border-strong/70 pt-10">
          <h3 className="text-[13px] font-semibold text-ink">Core values</h3>
          <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_VALUES.map((val) => (
              <div key={val.title}>
                <h4 className="text-[15px] font-semibold text-ink">
                  {val.title}
                </h4>
                <p className="mt-1.5 text-[13.5px] leading-[1.58] text-ink-muted">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
