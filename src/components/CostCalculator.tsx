import React, { useState } from 'react';
import { Calculator, Check, Calendar, RotateCcw, Sparkles } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface CostCalculatorProps {
  onBookWithEstimate: (estimateText: string) => void;
}

export const CostCalculator: React.FC<CostCalculatorProps> = ({ onBookWithEstimate }) => {
  const [fillingsCount, setFillingsCount] = useState(1);
  const [implantsCount, setImplantsCount] = useState(0);
  const [crownsCount, setCrownsCount] = useState(0);
  const [includeHygiene, setIncludeHygiene] = useState(true);
  const [extractionsCount, setExtractionsCount] = useState(0);

  const priceFillings = fillingsCount * 2500;
  const priceImplants = implantsCount * 20000;
  const priceCrowns = crownsCount * 14000;
  const priceHygiene = includeHygiene ? 3000 : 0;
  const priceExtractions = extractionsCount * 2000;

  const totalEstimate = priceFillings + priceImplants + priceCrowns + priceHygiene + priceExtractions;

  const resetCalculator = () => {
    setFillingsCount(1);
    setImplantsCount(0);
    setCrownsCount(0);
    setIncludeHygiene(true);
    setExtractionsCount(0);
  };

  const handleBook = () => {
    const items = [];
    if (fillingsCount > 0) items.push(`Лечение кариеса: ${fillingsCount} зуба(ов)`);
    if (implantsCount > 0) items.push(`Имплантация: ${implantsCount} шт.`);
    if (crownsCount > 0) items.push(`Коронки (цирконий): ${crownsCount} шт.`);
    if (includeHygiene) items.push(`Комплексная профгигиена`);
    if (extractionsCount > 0) items.push(`Удаление зубов: ${extractionsCount} шт.`);
    
    const summary = `Расчет на калькуляторе: ~${totalEstimate.toLocaleString('ru-RU')} ₽ (${items.join(', ')})`;
    onBookWithEstimate(summary);
  };

  return (
    <section id="calculator" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-semibold uppercase tracking-wider text-teal-700 mb-2">
            Интерактивный расчет
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Калькулятор ориентировочной стоимости
          </h2>
          <p className="mt-3 text-slate-600 leading-relaxed text-base">
            Выберите необходимые процедуры, чтобы получить предварительный расчет стоимости лечения в клинике «Доктор Ли».
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Left Column */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-2xs space-y-6">
            
            {/* Item 1: Кариес */}
            <div className="space-y-2 pb-4 border-b border-slate-100">
              <div className="flex items-center justify-between text-sm">
                <div>
                  <strong className="text-slate-900 font-semibold block">Лечение кариеса / световые пломбы</strong>
                  <span className="text-xs text-slate-500">2 500 ₽ за 1 зуб с анестезией</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setFillingsCount(Math.max(0, fillingsCount - 1))}
                    className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition-colors"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-bold text-slate-900 tabular-nums">
                    {fillingsCount}
                  </span>
                  <button
                    onClick={() => setFillingsCount(Math.min(10, fillingsCount + 1))}
                    className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Item 2: Имплантация */}
            <div className="space-y-2 pb-4 border-b border-slate-100">
              <div className="flex items-center justify-between text-sm">
                <div>
                  <strong className="text-slate-900 font-semibold block">Дентальная имплантация (Hiossen / Osstem)</strong>
                  <span className="text-xs text-slate-500">20 000 ₽ за установку 1 импланта</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setImplantsCount(Math.max(0, implantsCount - 1))}
                    className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition-colors"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-bold text-slate-900 tabular-nums">
                    {implantsCount}
                  </span>
                  <button
                    onClick={() => setImplantsCount(Math.min(8, implantsCount + 1))}
                    className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Item 3: Коронки */}
            <div className="space-y-2 pb-4 border-b border-slate-100">
              <div className="flex items-center justify-between text-sm">
                <div>
                  <strong className="text-slate-900 font-semibold block">Коронки из диоксида циркония</strong>
                  <span className="text-xs text-slate-500">14 000 ₽ за 1 единицу</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCrownsCount(Math.max(0, crownsCount - 1))}
                    className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition-colors"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-bold text-slate-900 tabular-nums">
                    {crownsCount}
                  </span>
                  <button
                    onClick={() => setCrownsCount(Math.min(10, crownsCount + 1))}
                    className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Item 4: Удаление зуба */}
            <div className="space-y-2 pb-4 border-b border-slate-100">
              <div className="flex items-center justify-between text-sm">
                <div>
                  <strong className="text-slate-900 font-semibold block">Удаление зуба (простое)</strong>
                  <span className="text-xs text-slate-500">2 000 ₽ за 1 зуб</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setExtractionsCount(Math.max(0, extractionsCount - 1))}
                    className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition-colors"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-bold text-slate-900 tabular-nums">
                    {extractionsCount}
                  </span>
                  <button
                    onClick={() => setExtractionsCount(Math.min(6, extractionsCount + 1))}
                    className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Item 5: Профгигиена */}
            <div className="flex items-center justify-between text-sm">
              <div>
                <strong className="text-slate-900 font-semibold block">Комплексная гигиена полости рта AirFlow</strong>
                <span className="text-xs text-slate-500">Ультразвук + AirFlow + полировка + фторирование (3 000 ₽)</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeHygiene}
                  onChange={(e) => setIncludeHygiene(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-600"></div>
              </label>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <button
                onClick={resetCalculator}
                className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Сбросить значения</span>
              </button>
            </div>
          </div>

          {/* Result Card Right Column */}
          <div className="lg:col-span-5 bg-linear-to-br from-slate-900 to-teal-950 p-6 sm:p-8 rounded-2xl text-white shadow-xl space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-400">
                Предварительная смета
              </span>
              <h3 className="text-2xl font-bold">
                Итоговый расчет
              </h3>
            </div>

            {/* Itemized list */}
            <div className="space-y-3 text-xs text-slate-300 divide-y divide-slate-800">
              {fillingsCount > 0 && (
                <div className="pt-2 flex justify-between">
                  <span>Лечение кариеса ({fillingsCount} шт.)</span>
                  <span className="font-semibold text-white tabular-nums">{priceFillings.toLocaleString('ru-RU')} ₽</span>
                </div>
              )}
              {implantsCount > 0 && (
                <div className="pt-2 flex justify-between">
                  <span>Имплантация ({implantsCount} шт.)</span>
                  <span className="font-semibold text-white tabular-nums">{priceImplants.toLocaleString('ru-RU')} ₽</span>
                </div>
              )}
              {crownsCount > 0 && (
                <div className="pt-2 flex justify-between">
                  <span>Циркониевые коронки ({crownsCount} шт.)</span>
                  <span className="font-semibold text-white tabular-nums">{priceCrowns.toLocaleString('ru-RU')} ₽</span>
                </div>
              )}
              {extractionsCount > 0 && (
                <div className="pt-2 flex justify-between">
                  <span>Удаление зубов ({extractionsCount} шт.)</span>
                  <span className="font-semibold text-white tabular-nums">{priceExtractions.toLocaleString('ru-RU')} ₽</span>
                </div>
              )}
              {includeHygiene && (
                <div className="pt-2 flex justify-between">
                  <span>Комплексная гигиена полости рта</span>
                  <span className="font-semibold text-white tabular-nums">3 000 ₽</span>
                </div>
              )}
            </div>

            {/* Grand Total */}
            <div className="pt-4 border-t border-slate-700/80 flex items-baseline justify-between">
              <div>
                <span className="text-xs text-slate-400 block">Ориентировочно:</span>
                <span className="text-3xl font-extrabold text-teal-300 tabular-nums">
                  {totalEstimate.toLocaleString('ru-RU')} ₽
                </span>
              </div>
              <span className="text-[11px] text-slate-400 text-right">
                Осмотр и составление сметы: <br/><strong className="text-emerald-400">Бесплатно (0 ₽)</strong>
              </span>
            </div>

            {/* Action */}
            <button
              onClick={handleBook}
              className="w-full py-3.5 px-4 text-sm font-bold text-slate-900 bg-linear-to-r from-teal-300 to-cyan-300 hover:from-teal-200 hover:to-cyan-200 rounded-xl transition-all shadow-md active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-slate-900" />
              <span>Записаться с этим расчетом</span>
            </button>

            <p className="text-[11px] text-slate-400 leading-relaxed text-center">
              Точная стоимость определяется на очном приеме у врача после клинического осмотра полости рта и снимков.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
