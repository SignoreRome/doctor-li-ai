import React, { useState } from 'react';
import { SERVICES, ServiceDetail, DOCTORS } from '../data/clinicData';
import { ArrowRight, Check, Clock, ChevronRight, X, Shield, Sparkles } from 'lucide-react';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceForBooking }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);

  const categories = [
    { id: 'all', label: 'Все направления' },
    { id: 'implant', label: 'Имплантация' },
    { id: 'therapy', label: 'Лечение кариеса' },
    { id: 'orthopedics', label: 'Коронки и виниры' },
    { id: 'surgery', label: 'Удаление зубов' },
    { id: 'hygiene', label: 'Профгигиена' },
    { id: 'diagnostics', label: 'Диагностика' },
  ];

  const filteredServices = activeCategory === 'all'
    ? SERVICES
    : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <section id="services" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-semibold uppercase tracking-wider text-teal-700 mb-2">
            Медицинские направления клиники
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Полный спектр стоматологической помощи
          </h2>
          <p className="mt-3 text-slate-600 leading-relaxed text-base">
            Используем проверенные клинические протоколы, передовые сертифицированные материалы 
            и бережное обезболивание для безупречного здоровья ваших зубов.
          </p>
        </div>

        {/* Category Filter Tabs (Zero-Pill compliant: segmented control) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-teal-700 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="group bg-white rounded-2xl border border-slate-200/90 hover:border-teal-400/80 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden"
            >
              <div className="p-6 space-y-4">
                
                {/* Header row inside card */}
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-teal-700 tracking-wide">
                      {service.categoryLabel}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                      {service.title}
                    </h3>
                  </div>
                  {service.badge && (
                    <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md shrink-0">
                      {service.badge}
                    </span>
                  )}
                </div>

                {/* Short description */}
                <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {service.shortDesc}
                </p>

                {/* Key advantages highlights */}
                <ul className="space-y-2 pt-2 text-xs text-slate-600">
                  {service.advantages.slice(0, 2).map((adv, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                      <span>{adv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Card Footer */}
              <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-400 block uppercase font-medium">Стоимость</span>
                  <span className="text-base font-bold text-slate-900 tabular-nums">
                    {service.priceLabel}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedService(service)}
                    className="text-xs font-semibold text-slate-600 hover:text-teal-700 p-2 rounded-lg hover:bg-slate-200/60 transition-colors"
                    title="Подробнее об услуге"
                  >
                    Подробнее
                  </button>
                  <button
                    onClick={() => onSelectServiceForBooking(service.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors cursor-pointer"
                  >
                    <span>Записаться</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-semibold text-teal-700 uppercase tracking-wider">
                  {selectedService.categoryLabel}
                </span>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">
                  {selectedService.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedService(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
                aria-label="Закрыть"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-6 text-sm text-slate-600 leading-relaxed">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">Описание процедуры</h4>
                <p>{selectedService.fullDesc}</p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">Показания к лечению</h4>
                <ul className="space-y-2">
                  {selectedService.indications.map((ind, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-teal-600 mt-2 shrink-0" />
                      <span>{ind}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">Ключевые преимущества в «Доктор Ли»</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedService.advantages.map((adv, i) => (
                    <div key={i} className="p-3 rounded-lg bg-teal-50/60 border border-teal-100 text-slate-800 text-xs flex items-start gap-2">
                      <Check className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                      <span>{adv}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Doctors responsible */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">Приём ведут специалисты</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedService.doctorIds.map((docId) => {
                    const doc = DOCTORS.find((d) => d.id === docId);
                    if (!doc) return null;
                    return (
                      <div key={docId} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-800 text-xs">
                        <span className="font-bold text-teal-800">{doc.initials}</span>
                        <span>{doc.name}</span>
                        <span className="text-slate-400">({doc.speciality.replace('Врач ', '')})</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="border-t border-slate-100 pt-5 flex items-center justify-between gap-4">
              <div>
                <span className="text-xs text-slate-400 block">Стоимость:</span>
                <span className="text-xl font-bold text-teal-800 tabular-nums">
                  {selectedService.priceLabel}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSelectedService(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  Закрыть
                </button>
                <button
                  onClick={() => {
                    const id = selectedService.id;
                    setSelectedService(null);
                    onSelectServiceForBooking(id);
                  }}
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg shadow-sm transition-colors"
                >
                  Записаться на эту процедуру
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
