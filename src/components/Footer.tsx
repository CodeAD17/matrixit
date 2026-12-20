import { BRAND } from '@/data/matrix';
import { MatrixLogo } from './MatrixLogo';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#040a12] py-14 text-white">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="max-w-[360px]">
            <MatrixLogo tone="light" showDescriptor />
            <p className="mt-5 text-[13.5px] leading-[1.6] text-white/60">
              {BRAND.footerStatement}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 text-[13.5px]">
            <div>
              <h4 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-steel-200/65 uppercase">
                Navigate
              </h4>
              <ul className="mt-4 space-y-2.5 text-white/70">
                <li><a href="#overview" className="hover:text-white transition-colors">Overview</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#amc" className="hover:text-white transition-colors">AMC Plans</a></li>
                <li><a href="#industries" className="hover:text-white transition-colors">Industries</a></li>
                <li><a href="#why-matrix" className="hover:text-white transition-colors">Why Matrix</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-steel-200/65 uppercase">
                Core Areas
              </h4>
              <ul className="mt-4 space-y-2.5 text-white/70">
                <li><a href="#services" className="hover:text-white transition-colors">Software &amp; Digital</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Enterprise IT</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Networking &amp; PoE</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Interiors &amp; HVAC</a></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h4 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-steel-200/65 uppercase">
                Lucknow HQ
              </h4>
              <p className="mt-4 text-white/70 leading-[1.6]">
                545 KA/RV 1425, Para Road<br />
                Rajajipuram, Lucknow
              </p>
              <a
                href={BRAND.phoneHref}
                className="mt-3 block text-sage-400 hover:underline tabular-nums"
              >
                {BRAND.phone}
              </a>
              <a
                href={BRAND.emailHref}
                className="mt-1 block text-white/70 hover:text-white transition-colors"
              >
                {BRAND.email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-[12.5px] text-white/45 sm:flex-row sm:items-center">
          <span>© 2026 {BRAND.name}. All rights reserved.</span>
          <span>{BRAND.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
