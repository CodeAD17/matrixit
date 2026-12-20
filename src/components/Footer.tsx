import { BRAND } from '@/data/matrix';

export function Footer() {
  return (
    <footer className="border-t border-white/12 bg-navy-950 py-10 text-white">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] text-white/70">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#amc" className="hover:text-white transition-colors">AMC Plans</a>
            <a href="#industries" className="hover:text-white transition-colors">Industries</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          <p className="text-[13px] text-white/55">
            © 2026 {BRAND.name}. Rajajipuram, Lucknow.
          </p>
        </div>
      </div>
    </footer>
  );
}
