/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { PriceListSection } from './components/PriceListSection';
import { DoctorsSection } from './components/DoctorsSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { CostCalculator } from './components/CostCalculator';
import { PatientInfoSection } from './components/PatientInfoSection';
import { ContactsSection } from './components/ContactsSection';
import { Footer } from './components/Footer';
import { BookingModal, BookingData } from './components/BookingModal';
import { AdminAppointmentsModal } from './components/AdminAppointmentsModal';
import { CLINIC_INFO } from './data/clinicData';
import { Phone, Calendar, MessageCircle } from 'lucide-react';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<{
    serviceId?: string;
    doctorId?: string;
    comment?: string;
  }>({});
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [appointments, setAppointments] = useState<BookingData[]>([]);

  // Load appointments from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('doctor_li_appointments');
      if (stored) {
        setAppointments(JSON.parse(stored));
      } else {
        // Initial sample appointment for quick demonstration in admin panel
        const initialSample: BookingData = {
          id: 'DL-720419',
          patientName: 'Сергей Викторович',
          phone: '+7 (913) 456-78-90',
          serviceId: 'implantaciya',
          serviceTitle: 'Дентальная имплантация зубов',
          doctorId: 'zubarev-sergey',
          doctorName: 'Зубарев Сергей Васильевич',
          date: '2026-10-18',
          time: '14:00',
          comment: 'Консультация по имплантации шестого зуба снизу',
          createdAt: '14.10.2026, 09:30',
          status: 'new'
        };
        setAppointments([initialSample]);
        localStorage.setItem('doctor_li_appointments', JSON.stringify([initialSample]));
      }
    } catch {
      // ignore
    }
  }, []);

  const handleOpenBooking = (prefill?: { serviceId?: string; doctorId?: string; comment?: string }) => {
    setBookingPrefill(prefill || {});
    setIsBookingOpen(true);
  };

  const handleBookingSuccess = (newBooking: BookingData) => {
    setAppointments((prev) => [newBooking, ...prev]);
  };

  const handleUpdateStatus = (id: string, newStatus: 'new' | 'confirmed' | 'cancelled') => {
    setAppointments((prev) => {
      const updated = prev.map((a) => (a.id === id ? { ...a, status: newStatus } : a));
      localStorage.setItem('doctor_li_appointments', JSON.stringify(updated));
      return updated;
    });
  };

  const handleDeleteBooking = (id: string) => {
    setAppointments((prev) => {
      const updated = prev.filter((a) => a.id !== id);
      localStorage.setItem('doctor_li_appointments', JSON.stringify(updated));
      return updated;
    });
  };

  const handleClearAll = () => {
    setAppointments([]);
    localStorage.removeItem('doctor_li_appointments');
  };

  const scrollToCalculator = () => {
    const el = document.getElementById('calculator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-teal-100 selection:text-teal-900">
      
      {/* Navigation */}
      <Navbar
        onOpenBooking={() => handleOpenBooking()}
        onOpenAdmin={() => setIsAdminOpen(true)}
        appointmentCount={appointments.length}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        <HeroSection
          onOpenBooking={() => handleOpenBooking()}
          onScrollToCalculator={scrollToCalculator}
        />

        <ServicesSection
          onSelectServiceForBooking={(serviceId) => handleOpenBooking({ serviceId })}
        />

        <PriceListSection
          onOpenBooking={(prefill) => handleOpenBooking(prefill)}
        />

        <DoctorsSection
          onSelectDoctorForBooking={(doctorId) => handleOpenBooking({ doctorId })}
        />

        <BeforeAfterSection
          onOpenBooking={() => handleOpenBooking()}
        />

        <CostCalculator
          onBookWithEstimate={(estimateText) => handleOpenBooking({ comment: estimateText })}
        />

        <PatientInfoSection />

        <ContactsSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenBooking={() => handleOpenBooking()}
        onOpenAdmin={() => setIsAdminOpen(true)}
        appointmentCount={appointments.length}
      />

      {/* Booking Dialog Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        prefill={bookingPrefill}
        onBookingSuccess={handleBookingSuccess}
      />

      {/* Admin Appointments Manager Modal */}
      <AdminAppointmentsModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        appointments={appointments}
        onUpdateStatus={handleUpdateStatus}
        onDeleteBooking={handleDeleteBooking}
        onClearAll={handleClearAll}
      />

      {/* Sticky Mobile Quick-Action Strip (<=15% viewport height rule compliant) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-2.5 shadow-lg flex items-center justify-between gap-3">
        <a
          href={`tel:${CLINIC_INFO.phoneMobile}`}
          className="flex-1 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
        >
          <Phone className="w-4 h-4 text-teal-700" />
          <span>Позвонить</span>
        </a>

        <button
          onClick={() => handleOpenBooking()}
          className="flex-1 py-2.5 px-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
        >
          <Calendar className="w-4 h-4" />
          <span>Записаться</span>
        </button>

        <a
          href={CLINIC_INFO.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center transition-colors"
          aria-label="WhatsApp"
        >
          <MessageCircle className="w-4 h-4" />
        </a>
      </div>

    </div>
  );
}
