import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { AccessibilityPanel } from './AccessibilityPanel';
import { CLINIC_INFO } from '../data/clinicData';

const PAGE_TITLES: Record<string, string> = {
  '/': 'Стоматологическая клиника «Доктор Ли» — Новосибирск',
  '/price': 'Прейскурант',
  '/rules': 'Правила поведения пациентов',
  '/supervisory': 'Надзорные органы',
  '/license': 'Лицензия',
  '/requisites': 'Реквизиты',
  '/documents': 'Документы',
};

const TITLE_SUFFIX = ' — Стоматологическая клиника «Доктор Ли»';

const ScrollManager: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1));
      const frame = requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0 });
        }
      });
      return () => cancelAnimationFrame(frame);
    }
    window.scrollTo({ top: 0 });
  }, [location.pathname, location.hash, location.key]);

  return null;
};

export const Layout: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    const pageTitle = PAGE_TITLES[location.pathname];
    if (location.pathname === '/') {
      document.title = pageTitle;
    } else {
      document.title = `${pageTitle ?? 'Страница не найдена'}${TITLE_SUFFIX}`;
    }
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-teal-100 selection:text-teal-900">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:bg-teal-700 focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
      >
        Перейти к основному содержанию
      </a>
      <ScrollManager />
      <Navbar />

      <main id="main" className="flex-1">
        <Outlet />
      </main>

      <Footer />
      <AccessibilityPanel />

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
};
