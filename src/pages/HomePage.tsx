import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { ServicesSection } from '../components/ServicesSection';
import { PriceListSection } from '../components/PriceListSection';
import { DoctorsSection } from '../components/DoctorsSection';
import { PatientInfoSection } from '../components/PatientInfoSection';
import { ContactsSection } from '../components/ContactsSection';

export const HomePage: React.FC = () => {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <PriceListSection />
      <DoctorsSection />
      <PatientInfoSection />
      <ContactsSection />
    </>
  );
};
