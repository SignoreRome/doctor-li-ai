/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { PriceListSection } from './components/PriceListSection';
import { DoctorsSection } from './components/DoctorsSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { PatientInfoSection } from './components/PatientInfoSection';
import { ContactsSection } from './components/ContactsSection';
import { Footer } from './components/Footer';
import { CLINIC_INFO } from './data/clinicData';
import { Phone } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-teal-100 selection:text-teal-900">
      
      {/* Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1">
        <HeroSection />

        <ServicesSection />

        <PriceListSection />

        <DoctorsSection />

        <BeforeAfterSection />

        <PatientInfoSection />

        <ContactsSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Sticky Mobile Quick-Action Strip (<=15% viewport height rule compliant) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-2.5 shadow-lg flex items-center">
        <a
          href={`tel:${CLINIC_INFO.phoneLandline}`}
          className="w-full py-2.5 px-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
        >
          <Phone className="w-4 h-4" />
          <span>Позвонить</span>
        </a>
      </div>

    </div>
  );
}
