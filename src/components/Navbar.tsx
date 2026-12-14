import React, { useState } from 'react';
import { Menu, X, Clock } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Top emergency & schedule strip */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 sm:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              {CLINIC_INFO.city}, {CLINIC_INFO.address.split(',')[1]}
            </span>
            <span className="hidden sm:inline-block text-slate-600">·</span>
            <span className="hidden sm:flex items-center gap-1 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-teal-400" />
              Пн–Пт {CLINIC_INFO.workingHours.weekdays}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${CLINIC_INFO.phoneLandline}`}
              className="hover:text-teal-400 transition-colors tabular-nums font-medium"
            >
              {CLINIC_INFO.phoneLandline}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation: 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-8">
          
          {/* Zone 1: Brand title wordmark */}
          <a href="#" className="flex items-center gap-3 shrink-0 group">
            <div className="w-10 h-10 rounded-xl bg-linear-to-br from-teal-500 to-cyan-600 flex items-center justify-center text-white shadow-sm shadow-teal-500/20 group-hover:scale-105 transition-transform">
              <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2C8.5 2 6 4.5 6 8c0 3.5 1.5 7 3 11 1 2.5 2 3 3 3s2-.5 3-3c1.5-4 3-7.5 3-11 0-3.5-2.5-6-6-6z" />
                <path d="M9 10c1 1 2 1 3 0" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-teal-600 transition-colors whitespace-nowrap">
                {CLINIC_INFO.name}
              </span>
              <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider whitespace-nowrap">
                {CLINIC_INFO.type}
              </span>
            </div>
          </a>

          {/* Zone 2: 4-5 Clean single-line nav links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#services" className="hover:text-teal-600 transition-colors whitespace-nowrap py-1">
              Услуги
            </a>
            <a href="#prices" className="hover:text-teal-600 transition-colors whitespace-nowrap py-1">
              Цены
            </a>
            <a href="#doctors" className="hover:text-teal-600 transition-colors whitespace-nowrap py-1">
              Врачи
            </a>
            <a href="#results" className="hover:text-teal-600 transition-colors whitespace-nowrap py-1">
              До и После
            </a>
            <a href="#patient-info" className="hover:text-teal-600 transition-colors whitespace-nowrap py-1">
              О клинике
            </a>
            <a href="#contacts" className="hover:text-teal-600 transition-colors whitespace-nowrap py-1">
              Контакты
            </a>
          </nav>

          {/* Zone 3: Phone with quick call affordance */}
          <div className="flex items-center gap-4 shrink-0">
            <a
              href={`tel:${CLINIC_INFO.phoneLandline}`}
              className="hidden sm:flex flex-col items-end text-right group"
            >
              <span className="text-xs text-slate-400 font-medium">Телефон клиники</span>
              <span className="text-base font-bold text-slate-900 group-hover:text-teal-600 transition-colors tabular-nums">
                {CLINIC_INFO.phoneLandline}
              </span>
            </a>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
              aria-label="Открыть меню"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-6 py-5 shadow-xl space-y-4 animate-in slide-in-from-top duration-200">
            <div className="grid grid-cols-2 gap-3 text-sm font-medium">
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-lg bg-slate-50 text-slate-800 hover:bg-teal-50 hover:text-teal-700"
              >
                Услуги
              </a>
              <a
                href="#prices"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-lg bg-slate-50 text-slate-800 hover:bg-teal-50 hover:text-teal-700"
              >
                Прайс-лист
              </a>
              <a
                href="#doctors"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-lg bg-slate-50 text-slate-800 hover:bg-teal-50 hover:text-teal-700"
              >
                Наши врачи
              </a>
              <a
                href="#results"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-lg bg-slate-50 text-slate-800 hover:bg-teal-50 hover:text-teal-700"
              >
                До / После
              </a>
              <a
                href="#patient-info"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-lg bg-slate-50 text-slate-800 hover:bg-teal-50 hover:text-teal-700"
              >
                Лицензии и реквизиты
              </a>
              <a
                href="#contacts"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-lg bg-slate-50 text-slate-800 hover:bg-teal-50 hover:text-teal-700 col-span-2"
              >
                Контакты и проезд
              </a>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <div className="text-xs text-slate-500">
                {CLINIC_INFO.address}
              </div>
              <div className="flex items-center justify-between text-sm">
                <a href={`tel:${CLINIC_INFO.phoneLandline}`} className="font-bold text-teal-700">
                  {CLINIC_INFO.phoneLandline}
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
