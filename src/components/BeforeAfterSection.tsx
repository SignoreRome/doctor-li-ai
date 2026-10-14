import React, { useState, useRef } from 'react';
import { BEFORE_AFTER_CASES, BeforeAfterCase } from '../data/clinicData';
import { Sparkles, Calendar, ArrowRight, User } from 'lucide-react';

interface BeforeAfterSectionProps {
  onOpenBooking: () => void;
}

export const BeforeAfterSection: React.FC<BeforeAfterSectionProps> = ({ onOpenBooking }) => {
  const [selectedCaseIndex, setSelectedCaseIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0 to 100
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const currentCase = BEFORE_AFTER_CASES[selectedCaseIndex];

  const handlePointerMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPosition(pct);
  };

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    handlePointerMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handlePointerMove(e.touches[0].clientX);
    }
  };

  return (
    <section id="results" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-semibold uppercase tracking-wider text-teal-700 mb-2">
            Клинические результаты
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Примеры преображения улыбок
          </h2>
          <p className="mt-3 text-slate-600 leading-relaxed text-base">
            Наглядная разница до и после лечения в клинике «Доктор Ли». Потяните ползунок, чтобы сравнить состояние до начала процедур и после завершения работы.
          </p>
        </div>

        {/* Case selector tabs */}
        <div className="flex items-center gap-3 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {BEFORE_AFTER_CASES.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => {
                setSelectedCaseIndex(idx);
                setSliderPosition(50);
              }}
              className={`px-4 py-2.5 text-xs font-semibold rounded-xl transition-all whitespace-nowrap cursor-pointer text-left ${
                selectedCaseIndex === idx
                  ? 'bg-teal-700 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              <div className="font-bold">{item.title}</div>
              <div className={`text-[11px] ${selectedCaseIndex === idx ? 'text-teal-200' : 'text-slate-400'}`}>
                {item.category}
              </div>
            </button>
          ))}
        </div>

        {/* Interactive Comparison Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
          
          {/* Interactive Split View Slider Container */}
          <div className="lg:col-span-7">
            <div
              ref={containerRef}
              onMouseDown={handleMouseDown}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              className="relative aspect-4/3 sm:aspect-16/10 rounded-2xl overflow-hidden select-none cursor-ew-resize border border-slate-300 shadow-md bg-slate-800"
            >
              {/* "After" Layer (Base / Right side) */}
              <div className="absolute inset-0 bg-linear-to-br from-teal-900 via-cyan-950 to-slate-900 flex flex-col justify-end p-6 text-white">
                <div className="space-y-2 max-w-sm">
                  <div className="inline-block px-2.5 py-1 rounded bg-teal-500/30 border border-teal-400/40 text-teal-300 text-xs font-bold uppercase tracking-wider">
                    Результат лечения (После)
                  </div>
                  <p className="text-sm text-slate-200">
                    {currentCase.afterImgDesc}
                  </p>
                </div>
              </div>

              {/* "Before" Layer (Clipped to sliderPosition / Left side) */}
              <div
                style={{ width: `${sliderPosition}%` }}
                className="absolute inset-0 bg-linear-to-br from-slate-900 via-stone-900 to-neutral-900 flex flex-col justify-end p-6 text-white overflow-hidden border-r-2 border-white/90 shadow-2xl"
              >
                <div className="space-y-2 w-[480px]">
                  <div className="inline-block px-2.5 py-1 rounded bg-red-500/30 border border-red-400/40 text-red-300 text-xs font-bold uppercase tracking-wider">
                    Исходное состояние (До)
                  </div>
                  <p className="text-sm text-slate-300">
                    {currentCase.beforeImgDesc}
                  </p>
                </div>
              </div>

              {/* Slider Divider Handle */}
              <div
                style={{ left: `${sliderPosition}%` }}
                className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize flex items-center justify-center -translate-x-1/2 pointer-events-none"
              >
                <div className="w-8 h-8 rounded-full bg-white text-slate-800 shadow-lg flex items-center justify-center font-bold text-xs pointer-events-auto">
                  ↔
                </div>
              </div>

              {/* Hint badge */}
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-xs text-white text-[11px] px-3 py-1 rounded-full font-medium pointer-events-none">
                Передвигайте ползунок
              </div>
            </div>
          </div>

          {/* Right Info Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-semibold text-teal-700 uppercase tracking-wider">
                {currentCase.category}
              </span>
              <h3 className="text-2xl font-bold text-slate-900">
                {currentCase.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {currentCase.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 py-2 border-y border-slate-200/80">
              <div>
                <span className="text-xs text-slate-400 block font-medium">Лечащий врач:</span>
                <span className="text-sm font-semibold text-slate-800">{currentCase.doctor}</span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block font-medium">Срок лечения:</span>
                <span className="text-sm font-semibold text-teal-700">{currentCase.timeframe}</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Записаться на консультацию</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
