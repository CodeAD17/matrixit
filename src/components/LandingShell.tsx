'use client';

import { useState } from 'react';
import { Header } from './Header';
import { Hero } from './Hero';
import { Overview } from './Overview';
import { VisualMarquee } from './VisualMarquee';
import { Services } from './Services';
import { SupportAndSpecs } from './SupportAndSpecs';
import { WhyAndIndustries } from './WhyAndIndustries';
import { Contact } from './Contact';
import { Footer } from './Footer';
import { SERVICES } from '@/data/matrix';

export function LandingShell() {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);
  const [activeServiceId, setActiveServiceId] = useState<string>(SERVICES[0].id);

  const jumpToContactWithService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const jumpToServiceCard = (serviceId: string) => {
    setActiveServiceId(serviceId);
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Overview />
        <VisualMarquee onJumpToService={jumpToServiceCard} />
        <Services
          activeId={activeServiceId}
          onActiveIdChange={setActiveServiceId}
          onSelectServiceForInquiry={jumpToContactWithService}
        />
        <SupportAndSpecs onSelectAmcInquiry={jumpToContactWithService} />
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
