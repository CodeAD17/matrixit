import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';

export const metadata: Metadata = {
  title: 'Matrix IT Solutions | IT Systems, Networking, Interiors & HVAC in Lucknow',
  description:
    'Lucknow-based technology and infrastructure company delivering custom software, digital marketing, ERP integration, structured cabling, hardware AMC, procurement, office interiors, and HVAC services.',
  keywords: [
    'Matrix IT Solutions',
    'IT solutions Lucknow',
    'software development Lucknow',
    'structured cabling Cat6 Cat7',
    'hardware AMC Lucknow',
    'office interiors Lucknow',
    'HVAC ducting Lucknow',
  ],
  openGraph: {
    title: 'Matrix IT Solutions | Lucknow',
    description:
      'Custom software, enterprise integration, networking, hardware AMC, procurement, modular office interiors, and HVAC solutions.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-[4px] focus:bg-navy-800 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:outline-none focus:ring-2 focus:ring-sage-500"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
