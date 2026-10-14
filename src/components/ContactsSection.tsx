import React from 'react';
import { CLINIC_INFO } from '../data/clinicData';
import { MapPin, Phone, Mail, Clock, ExternalLink, MessageCircle, Navigation } from 'lucide-react';

export const ContactsSection: React.FC = () => {
  return (
    <section id="contacts" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-semibold uppercase tracking-wider text-teal-700 mb-2">
            Связь с клиникой и схема проезда
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Контакты клиники «Доктор Ли»
          </h2>
          <p className="mt-3 text-slate-600 leading-relaxed text-base">
            Мы находимся в Кировском районе Новосибирска. Удобная парковка возле входа и шаговая доступность от остановок общественного транспорта.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Contact Info Cards */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
            
            {/* Address */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2">
              <div className="flex items-center gap-2.5 text-teal-700 font-semibold text-sm">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>Наш адрес</span>
              </div>
              <p className="text-base font-bold text-slate-900">
                {CLINIC_INFO.address}
              </p>
              <p className="text-xs text-slate-500">
                Остановка «Сибиряков-Гвардейцев». Вход со стороны улицы, кабинет 8.
              </p>
            </div>

            {/* Phones */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-3">
              <div className="flex items-center gap-2.5 text-teal-700 font-semibold text-sm">
                <Phone className="w-4 h-4 shrink-0" />
                <span>Телефоны для записи</span>
              </div>
              <div className="space-y-1.5">
                <div>
                  <a
                    href={`tel:${CLINIC_INFO.phoneLandline}`}
                    className="text-lg font-bold text-slate-900 hover:text-teal-700 transition-colors tabular-nums block"
                  >
                    {CLINIC_INFO.phoneLandline}
                  </a>
                  <span className="text-[11px] text-slate-400">Городской телефон клиники</span>
                </div>
                <div>
                  <a
                    href={`tel:${CLINIC_INFO.phoneMobile}`}
                    className="text-base font-semibold text-slate-700 hover:text-teal-700 transition-colors tabular-nums block"
                  >
                    {CLINIC_INFO.phoneMobile}
                  </a>
                  <span className="text-[11px] text-slate-400">Мобильный / WhatsApp для консультаций</span>
                </div>
              </div>
            </div>

            {/* Working Hours & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
                <div className="flex items-center gap-2 text-teal-700 font-semibold text-xs">
                  <Clock className="w-3.5 h-3.5" />
                  <span>График работы</span>
                </div>
                <div className="text-sm font-bold text-slate-900">Пн–Пт: 10:00 – 20:00</div>
                <div className="text-xs text-slate-500">Сб–Вс: по записи</div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
                <div className="flex items-center gap-2 text-teal-700 font-semibold text-xs">
                  <Mail className="w-3.5 h-3.5" />
                  <span>Электронная почта</span>
                </div>
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="text-sm font-bold text-slate-900 hover:text-teal-700 transition-colors block truncate"
                >
                  {CLINIC_INFO.email}
                </a>
                <div className="text-xs text-slate-500">Официальная переписка</div>
              </div>
            </div>

            {/* Direct messengers */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-2xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Написать в WhatsApp</span>
              </a>

              <a
                href={CLINIC_INFO.map2gisUrl}
                target="_blank"
                rel="noreferrer"
                className="py-3 px-4 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-2xs"
              >
                <span>2ГИС</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>

          </div>

          {/* Right: Interactive 2GIS / Map Presentation Box */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-slate-300 bg-white shadow-sm flex flex-col">
            
            {/* Visual Map Canvas / Interactive simulated viewport */}
            <div className="relative flex-1 min-h-[360px] bg-slate-100 flex flex-col justify-between p-6 overflow-hidden">
              
              {/* Geometric map background lines simulating Novosibirsk street grid */}
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#64748B" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                  {/* Street arterial lines */}
                  <line x1="0" y1="120" x2="1000" y2="120" stroke="#0D9488" strokeWidth="6" strokeOpacity="0.4" />
                  <line x1="240" y1="0" x2="240" y2="600" stroke="#0284C7" strokeWidth="5" strokeOpacity="0.4" />
                </svg>
              </div>

              {/* Marker pin on Map */}
              <div className="relative z-10 flex flex-col items-center justify-center my-auto">
                <div className="bg-white/95 backdrop-blur-md px-5 py-4 rounded-2xl shadow-xl border border-teal-500/30 text-center max-w-sm space-y-2 animate-bounce-subtle">
                  <div className="w-10 h-10 rounded-full bg-teal-600 text-white flex items-center justify-center mx-auto shadow-md shadow-teal-600/30">
                    <Navigation className="w-5 h-5 fill-white text-white" />
                  </div>
                  <div>
                    <strong className="text-sm font-bold text-slate-900 block">
                      Клиника «Доктор Ли»
                    </strong>
                    <span className="text-xs text-slate-600 block mt-0.5">
                      ул. Сибиряков-Гвардейцев, 63, комната 8
                    </span>
                    <span className="text-[11px] text-teal-700 font-semibold block mt-1">
                      Координаты: 54.935157, 82.897573
                    </span>
                  </div>
                </div>
              </div>

              {/* Map controls bottom strip */}
              <div className="relative z-10 bg-white/90 backdrop-blur-md p-4 rounded-xl border border-slate-200/90 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="text-slate-600">
                  Открыть подробный маршрут с учетом пробок:
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={CLINIC_INFO.map2gisUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <span>Открыть в 2ГИС</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={CLINIC_INFO.yandexMapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <span>Яндекс.Карты</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
