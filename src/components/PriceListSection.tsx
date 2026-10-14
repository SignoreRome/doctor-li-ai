import React, { useState, useMemo } from 'react';
import { PRICE_LIST, PriceItem, CLINIC_INFO } from '../data/clinicData';
import { Search, Calendar, Info, Check, HelpCircle, X } from 'lucide-react';

interface PriceListSectionProps {
  onOpenBooking: (prefill?: { serviceId?: string }) => void;
}

export const PriceListSection: React.FC<PriceListSectionProps> = ({ onOpenBooking }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Весь прайс' },
    { id: 'implant', label: 'Имплантация' },
    { id: 'therapy', label: 'Терапия / Кариес' },
    { id: 'orthopedics', label: 'Ортопедия / Коронки' },
    { id: 'surgery', label: 'Хирургия / Удаление' },
    { id: 'hygiene', label: 'Гигиена' },
    { id: 'diagnostics', label: 'Диагностика' },
  ];

  const filteredPrices = useMemo(() => {
    return PRICE_LIST.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.note && item.note.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  return (
    <section id="prices" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-teal-700 mb-2">
              Прозрачная стоимость лечения
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Официальный прайс-лист клиники
            </h2>
            <p className="mt-2 text-slate-600 text-sm max-w-2xl">
              Честные цены без скрытых платежей. Итоговый план лечения составляется доктором после осмотра и фиксируется в договоре.
            </p>
          </div>

          {/* Consultation promo badge */}
          <div className="p-4 rounded-xl bg-teal-50/80 border border-teal-200/80 text-xs text-slate-700 max-w-sm space-y-1 shrink-0">
            <div className="font-bold text-teal-900 flex items-center gap-1.5">
              <Check className="w-4 h-4 text-teal-700" />
              Бесплатная первичная консультация
            </div>
            <p className="text-slate-600">
              Осмотр и составление финансового плана проводятся бесплатно при начале лечения.
            </p>
          </div>
        </div>

        {/* Search & Category Filter Toolbar */}
        <div className="space-y-4 mb-8">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск по процедурам (например, имплант, коронка, кариес)..."
              className="w-full pl-10 pr-10 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 transition-all text-slate-900 placeholder:text-slate-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
                title="Очистить"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-slate-900 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Price Table Container */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-2xs bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                <tr>
                  <th scope="col" className="py-3.5 px-6">Наименование медицинской услуги</th>
                  <th scope="col" className="py-3.5 px-6 whitespace-nowrap">Примечание / Система</th>
                  <th scope="col" className="py-3.5 px-6 text-right whitespace-nowrap">Стоимость</th>
                  <th scope="col" className="py-3.5 px-6 text-right">Действие</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPrices.length > 0 ? (
                  filteredPrices.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-teal-50/30 transition-colors group"
                    >
                      <td className="py-4 px-6 text-slate-900 font-medium">
                        {item.name}
                      </td>
                      <td className="py-4 px-6 text-xs text-slate-500">
                        {item.note || '—'}
                      </td>
                      <td className="py-4 px-6 text-right font-bold text-slate-900 tabular-nums whitespace-nowrap">
                        {item.priceFormatted}
                      </td>
                      <td className="py-4 px-6 text-right whitespace-nowrap">
                        <button
                          onClick={() => onOpenBooking()}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors cursor-pointer"
                        >
                          <Calendar className="w-3.5 h-3.5 text-teal-600" />
                          <span>Записаться</span>
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="py-12 text-center text-slate-500">
                      По вашему запросу «{searchQuery}» ничего не найдено. Попробуйте изменить формулировку.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          {/* Table Bottom note */}
          <div className="p-4 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
            <span>
              Цены указаны в рублях и действительны на 2026 год в клинике «Доктор Ли».
            </span>
            <a
              href={`tel:${CLINIC_INFO.phoneLandline}`}
              className="font-semibold text-teal-800 hover:underline tabular-nums"
            >
              Уточнить по телефону: {CLINIC_INFO.phoneLandline}
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
