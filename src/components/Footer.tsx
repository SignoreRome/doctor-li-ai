import React from 'react';
import { Link } from 'react-router-dom';
import { CLINIC_INFO } from '../data/clinicData';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const PATIENT_LINKS = [
  { label: 'Правила поведения', to: '/rules' },
  { label: 'Надзорные органы', to: '/supervisory' },
  { label: 'Лицензия', to: '/license' },
  { label: 'Реквизиты', to: '/requisites' },
  { label: 'Документы', to: '/documents' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 text-xs border-t border-slate-800">
      {/* Top Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1: Brand & License */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-linear-to-br from-teal-500 to-cyan-600 flex items-center justify-center text-white">
                <svg
                  className="w-5 h-5 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2C8.5 2 6 4.5 6 8c0 3.5 1.5 7 3 11 1 2.5 2 3 3 3s2-.5 3-3c1.5-4 3-7.5 3-11 0-3.5-2.5-6-6-6z" />
                  <path d="M9 10c1 1 2 1 3 0" />
                </svg>
              </div>
              <div>
                <span className="text-lg font-bold text-white tracking-tight block">
                  {CLINIC_INFO.name}
                </span>
                <span className="text-[11px] text-teal-400 uppercase tracking-wider block">
                  {CLINIC_INFO.type}
                </span>
              </div>
            </div>

            <p className="text-slate-400 leading-relaxed text-xs max-w-sm">
              Комплексная стоматологическая помощь для всей семьи в Кировском районе Новосибирска.
              Современное оборудование, проверенные имплантационные протоколы и внимательное
              отношение к каждому пациенту.
            </p>

            <div className="pt-1 text-[11px] text-slate-500 space-y-1">
              <div>{CLINIC_INFO.legalName}</div>
              <div>ОГРН: {CLINIC_INFO.ogrn} · ИНН: {CLINIC_INFO.inn}</div>
              <div>{CLINIC_INFO.license}</div>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white">
              Разделы сайта
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/#services" className="hover:text-teal-400 transition-colors">
                  Медицинские услуги
                </Link>
              </li>
              <li>
                <Link to="/price" className="hover:text-teal-400 transition-colors">
                  Официальный прайс-лист
                </Link>
              </li>
              <li>
                <Link to="/#doctors" className="hover:text-teal-400 transition-colors">
                  Врачи клиники
                </Link>
              </li>
              <li>
                <Link to="/#contacts" className="hover:text-teal-400 transition-colors">
                  Контакты и схема проезда
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Patient Information */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white">Пациентам</div>
            <ul className="space-y-2 text-xs">
              {PATIENT_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-teal-400 transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contacts & Working Hours */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white">
              Контакты и приём
            </div>
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>{CLINIC_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <a
                  href={`tel:${CLINIC_INFO.phoneLandline}`}
                  className="hover:text-teal-400 font-bold tabular-nums"
                >
                  {CLINIC_INFO.phoneLandline}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-teal-400">
                  {CLINIC_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Пн–Пт {CLINIC_INFO.workingHours.weekdays}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sub-footer */}
      <div className="border-t border-slate-800 py-6 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} {CLINIC_INFO.legalName}. Все права защищены. Имеются
            противопоказания, необходима консультация специалиста.
          </div>
          <div className="flex items-center gap-4">
            <Link to="/documents" className="hover:text-slate-400 transition-colors">
              Документы
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
