import React from 'react';
import { Calendar, Calculator, ShieldCheck, Award, HeartPulse, CheckCircle2, MapPin, Sparkles } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface HeroSectionProps {
  onOpenBooking: () => void;
  onScrollToCalculator: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBooking, onScrollToCalculator }) => {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-teal-50/50 via-white to-slate-50 pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-slate-200">
      {/* Subtle background ambient mesh */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/4 w-[600px] h-[600px] bg-teal-200/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-1/4 w-[500px] h-[500px] bg-cyan-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Heading and Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Unboxed clean metadata kicker (Zero-Pill compliant) */}
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-800">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-teal-600" />
                Стоматологическая клиника «Доктор Ли»
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-slate-600">Новосибирск, Кировский район</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15] text-balance">
              Бережная стоматология и имплантация экспертного уровня
            </h1>

            {/* Body proposition */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Сохраняем здоровье и естественную красоту ваших зубов. Полный цикл лечения от профилактической гигиены 
              до премиальной дентальной имплантации и протезирования коронками из диоксида циркония.
            </p>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
                <div className="text-2xl font-bold text-teal-700 tabular-nums">0 ₽</div>
                <div className="text-xs text-slate-500 mt-0.5 font-medium">Консультация и план лечения</div>
              </div>
              <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
                <div className="text-2xl font-bold text-slate-900 tabular-nums">&gt;20 лет</div>
                <div className="text-xs text-slate-500 mt-0.5 font-medium">Опыт главного врача</div>
              </div>
              <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs col-span-2 sm:col-span-1">
                <div className="text-2xl font-bold text-slate-900 tabular-nums">100%</div>
                <div className="text-xs text-slate-500 mt-0.5 font-medium">Стерильность АнтиСПИД</div>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-base font-semibold text-white bg-linear-to-r from-teal-600 to-cyan-600 rounded-xl hover:from-teal-700 hover:to-cyan-700 shadow-lg shadow-teal-600/25 active:scale-98 transition-all cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                <span>Записаться на бесплатный осмотр</span>
              </button>

              <button
                onClick={onScrollToCalculator}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-base font-semibold text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 hover:text-teal-700 shadow-2xs transition-colors cursor-pointer"
              >
                <Calculator className="w-5 h-5 text-teal-600" />
                <span>Рассчитать стоимость</span>
              </button>
            </div>

            {/* Location and contact note */}
            <div className="flex items-center gap-2 text-xs text-slate-500 pt-2">
              <MapPin className="w-4 h-4 text-teal-600 shrink-0" />
              <span>{CLINIC_INFO.address}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="font-semibold text-slate-700">Остановка «Сибиряков-Гвардейцев»</span>
            </div>
          </div>

          {/* Right Column: Visual Feature Showcase Container */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-linear-to-br from-slate-900 via-teal-950 to-slate-900 p-8 text-white shadow-2xl border border-teal-500/20 overflow-hidden">
              
              {/* Dental clinic aesthetic background illustration */}
              <div className="absolute inset-0 opacity-15 pointer-events-none">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M0,0 L100,100 M100,0 L0,100" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2,2"/>
                  <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.5"/>
                  <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.3"/>
                </svg>
              </div>

              <div className="relative z-10 space-y-6">
                
                {/* Clinic Card Header */}
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-teal-400">
                      Лицензированная медицина
                    </span>
                    <h3 className="text-xl font-bold text-white">
                      Преимущества лечения в «Доктор Ли»
                    </h3>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-teal-500/20 border border-teal-400/30 flex items-center justify-center text-teal-300">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                </div>

                {/* Advantage items */}
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-100 font-semibold block">Оригинальные импланты США и Ю.Кореи</strong>
                      <span className="text-slate-300 text-xs">Системы Hiossen, Osstem и немецкие Sky Bredent с гарантией приживаемости.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-100 font-semibold block">Атравматичные и безболезненные методики</strong>
                      <span className="text-slate-300 text-xs">Современная карпульная анестезия, коффердам и бережное сохранение костной ткани.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-100 font-semibold block">Фиксированная смета без доплат</strong>
                      <span className="text-slate-300 text-xs">План лечения и стоимость согласовываются с вами до начала манипуляций.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-100 font-semibold block">Собственные опытные ортопеды и хирурги</strong>
                      <span className="text-slate-300 text-xs">Слаженная команда врачей ведет пациента от первого снимка до идеальной улыбки.</span>
                    </div>
                  </div>
                </div>

                {/* Direct quick action inside card */}
                <div className="pt-4 border-t border-teal-500/20 flex items-center justify-between">
                  <div className="text-xs text-slate-300">
                    Городской: <span className="font-bold text-white tabular-nums">{CLINIC_INFO.phoneLandline}</span>
                  </div>
                  <a
                    href={CLINIC_INFO.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-300 hover:text-white transition-colors"
                  >
                    <span>Написать в WhatsApp</span>
                    <span>→</span>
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
