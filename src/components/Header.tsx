'use client';

import { useEffect, useState } from 'react';
import { Menu, Terminal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MatrixMark } from './MatrixLogo';
import { BRAND } from '@/data/matrix';

const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Services', href: '#services' },
  { label: 'AMC & Specs', href: '#amc' },
  { label: 'Industries', href: '#industries' },
  { label: 'Why Matrix', href: '#why-matrix' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5 pointer-events-none">
      <div className="mx-auto flex max-w-[1160px] items-center justify-between md:justify-center md:gap-3 pointer-events-auto">
        {/* Left brand lockup pill */}
        <a
          href="#top"
          aria-label={`${BRAND.name} — Home`}
          className={`flex h-11 shrink-0 items-center gap-2.5 rounded-full bg-white/95 pl-2.5 pr-4 backdrop-blur-md transition-all duration-300 ring-1 ring-navy-800/8 ${
            scrolled
              ? 'shadow-[0_8px_30px_rgba(5,12,21,0.18)]'
              : 'shadow-[0_6px_24px_rgba(5,12,21,0.12)]'
          } hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500`}
        >
          <MatrixMark className="h-[26px] w-[26px] shrink-0" strokeColor="#FFFFFF" tone="dark" />
          <span className="flex flex-col leading-none">
            <span className="text-[13px] font-extrabold tracking-[0.07em] text-navy-800">
              MATRIX
            </span>
            <span className="mt-[2px] text-[7.5px] font-semibold tracking-[0.19em] text-navy-800/70">
              IT SOLUTIONS
            </span>
          </span>
        </a>

        {/* Center white nav capsule (desktop) */}
        <nav
          aria-label="Primary navigation"
          className={`hidden md:flex h-11 items-center gap-1 rounded-full bg-white/92 px-2 backdrop-blur-md transition-all duration-300 ring-1 ring-navy-800/8 ${
            scrolled
              ? 'shadow-[0_8px_30px_rgba(5,12,21,0.16)]'
              : 'shadow-[0_6px_24px_rgba(5,12,21,0.10)]'
          }`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] font-medium text-navy-800/85 transition-colors hover:bg-navy-800/[0.06] hover:text-navy-800 lg:px-3.5 lg:text-[13.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className={`inline-flex h-11 items-center gap-2 rounded-full bg-[#0d1824] px-5 text-[13.5px] font-medium text-white backdrop-blur-md ring-1 ring-white/15 transition-all duration-300 hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400 ${
              scrolled
                ? 'shadow-[0_10px_28px_rgba(5,12,21,0.28)]'
                : 'shadow-[0_8px_22px_rgba(5,12,21,0.20)]'
            }`}
          >
            <Terminal className="h-3.5 w-3.5 text-sage-400" strokeWidth={2} aria-hidden="true" />
            <span>Contact</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-navy-800 shadow-[0_6px_24px_rgba(5,12,21,0.12)] ring-1 ring-navy-800/10 backdrop-blur-md transition-colors hover:bg-white md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile navigation"
            className="pointer-events-auto mx-auto mt-3 max-w-[420px] rounded-2xl bg-white/96 p-2 shadow-[0_20px_50px_rgba(5,12,21,0.22)] ring-1 ring-navy-800/10 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-[15px] font-medium text-navy-800 transition-colors hover:bg-ice-100"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
