import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { ServicesSection } from '../components/ServicesSection';
import { ServiceDetailModal } from '../components/ServiceDetailModal';
import { TeamSection } from '../components/TeamSection';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
import { ProcessSection } from '../components/ProcessSection';
import { ContactSection } from '../components/ContactSection';
import { Footer } from '../components/Footer';
import { FloatingActions } from '../components/FloatingActions';
import { type ServiceItem } from '../utils/firmData';

export const HomePage: React.FC = () => {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [preselectedService, setPreselectedService] = useState<string>('');

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookConsultation = () => {
    scrollToSection('contact');
  };

  const handleRequestServiceConsultation = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    setActiveService(null);
    setTimeout(() => {
      scrollToSection('contact');
    }, 60);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#252D38]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#071D38] focus:text-white focus:rounded-md focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar onBookConsultation={handleBookConsultation} />

      <main id="main-content" className="flex-1">
        <HeroSection
          onExploreServices={() => scrollToSection('services')}
          onScheduleConsultation={handleBookConsultation}
        />
        <AboutSection />
        <ServicesSection onSelectService={setActiveService} />
        <TeamSection />
        <WhyChooseUsSection />
        <ProcessSection />
        <ContactSection preselectedService={preselectedService} />
      </main>

      <Footer onSelectServiceName={(title) => setPreselectedService(title)} />
      <FloatingActions />

      <ServiceDetailModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onRequestConsultation={handleRequestServiceConsultation}
      />
    </div>
  );
};
