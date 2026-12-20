'use client';

import { useEffect, useState } from 'react';
import { List, X } from '@phosphor-icons/react';
import { MatrixLogo } from './MatrixLogo';
import { BRAND } from '@/data/matrix';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'AMC Plans', href: '#amc' },
  { label: 'Industries', href: '#industries' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'border-border bg-surface/95 backdrop-blur-md'
          : 'border-border/70 bg-canvas/95 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#top"
          aria-label={`${BRAND.name} home`}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 rounded-[4px]"
        >
          <MatrixLogo tone="dark" compact />
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[14px] font-medium text-ink-secondary transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 rounded-[4px]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden whitespace-nowrap rounded-[4px] bg-navy-800 px-4 py-2 text-[13.5px] font-medium text-white transition-colors hover:bg-navy-700 active:translate-y-[1px] sm:inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 focus-visible:ring-offset-2"
          >
            Request a quote
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-border text-ink transition-colors hover:bg-surface-subtle md:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
          >
            {mobileOpen ? <X size={20} weight="regular" /> : <List size={20} weight="regular" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-border bg-surface px-5 py-4 md:hidden"
        >
          <div className="flex flex-col divide-y divide-border/70">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-[15px] font-medium text-ink transition-colors hover:text-sage-600"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex justify-center rounded-[4px] bg-navy-800 px-4 py-3 text-[14px] font-medium text-white"
            >
              Request a quote
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
