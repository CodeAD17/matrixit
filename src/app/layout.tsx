import type { Metadata } from 'next';
import '@fontsource-variable/inter';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { GeistPixelSquare } from 'geist/font/pixel/square';
import './globals.css';

export const metadata: Metadata = {
  title: 'Matrix IT Solutions — Complete IT Solutions, Infrastructure & Digital Growth',
  description:
    'Lucknow-headquartered technology and infrastructure partner delivering custom software, digital marketing, enterprise integration, networking & PoE, hardware AMC, procurement, office interiors, and HVAC solutions.',
  keywords: [
    'Matrix IT Solutions',
    'IT Solutions Lucknow',
    'Software Development',
    'IT System Integration',
    'Structured Cabling',
    'Hardware AMC',
    'Office Interiors',
    'HVAC Solutions Lucknow',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} ${GeistPixelSquare.variable}`}
    >
      <body className="antialiased selection:bg-sage-500/25 selection:text-navy-900">
        {children}
      </body>
    </html>
  );
}
