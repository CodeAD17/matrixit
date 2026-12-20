'use client';

import { useState } from 'react';
import { Header } from './Header';
import { Hero } from './Hero';
import { PartnersStrip } from './PartnersStrip';
import { Services } from './Services';
import { Overview } from './Overview';
import { SupportAndSpecs } from './SupportAndSpecs';
import { WhyAndIndustries } from './WhyAndIndustries';
import { Contact } from './Contact';
import { Footer } from './Footer';
import { SERVICES } from '@/data/matrix';

export function LandingShell() {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);
  const [drawerServiceId, setDrawerServiceId] = useState<string | null>(null);

  const handleRequestQuote = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Header />
      <main id="main-content">
        <Hero onOpenServiceById={(id) => setDrawerServiceId(id)} />
        <PartnersStrip />
        <Services
          drawerServiceId={drawerServiceId}
          onOpenDrawer={setDrawerServiceId}
          onRequestQuote={handleRequestQuote}
        />
        <Overview />
        <SupportAndSpecs onRequestQuote={handleRequestQuote} />
        <WhyAndIndustries />
        <Contact
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>
      <Footer />
    </>
  );
}
