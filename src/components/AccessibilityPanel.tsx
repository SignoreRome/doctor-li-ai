import React from 'react';
import { A11yFontSize, useA11y } from '../a11y/AccessibilityContext';

const FONT_SIZE_STEPS: A11yFontSize[] = [100, 115, 130, 145];

const THEME_OPTIONS = [
  { value: 'default', label: 'Обычная' },
  { value: 'bw', label: 'Чёрным по белому' },
  { value: 'wb', label: 'Белым по чёрному' },
  { value: 'blue', label: 'Тёмно-синим по голубому' },
] as const;

const SPACING_OPTIONS = [
  { value: 'normal', label: 'Одинарный' },
  { value: 'medium', label: 'Полуторный' },
  { value: 'large', label: 'Двойной' },
] as const;

const FONT_OPTIONS = [
  { value: 'default', label: 'Обычный' },
  { value: 'sans', label: 'Без засечек' },
] as const;

const optionClass = (active: boolean) =>
  `rounded-lg border px-3 py-2 text-sm text-left transition-colors ${
    active
      ? 'border-teal-700 bg-teal-50 font-semibold text-teal-800'
      : 'border-slate-200 bg-white text-slate-700 hover:border-teal-400 hover:bg-slate-50'
  }`;

export const AccessibilityPanel: React.FC = () => {
  const { settings, setSettings, reset } = useA11y();

  if (!settings.enabled) return null;

  const currentFontIndex = FONT_SIZE_STEPS.indexOf(settings.fontSize);
  const canDecrease = currentFontIndex > 0;
  const canIncrease = currentFontIndex < FONT_SIZE_STEPS.length - 1;

  const changeFontSize = (delta: -1 | 1) => {
    const nextIndex = currentFontIndex + delta;
    if (nextIndex < 0 || nextIndex >= FONT_SIZE_STEPS.length) return;
    setSettings({ fontSize: FONT_SIZE_STEPS[nextIndex] });
  };

  return (
    <div
      role="region"
      aria-label="Настройки версии для слабовидящих"
      className="fixed bottom-4 right-4 z-50 w-[min(360px,calc(100vw-2rem))] max-h-[80vh] overflow-auto rounded-2xl bg-white border border-slate-200 shadow-xl p-4 space-y-4"
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-base font-bold text-slate-900">Версия для слабовидящих</h2>
        <button
          type="button"
          onClick={reset}
          className="shrink-0 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
        >
          Обычная версия
        </button>
      </div>

      <div className="space-y-2">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Размер шрифта</div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => changeFontSize(-1)}
            disabled={!canDecrease}
            aria-label="Уменьшить размер шрифта"
            className="w-10 h-10 rounded-lg border border-slate-300 text-base font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            A−
          </button>
          <span
            className="min-w-[4rem] text-center text-sm font-semibold text-slate-800 tabular-nums"
            aria-live="polite"
          >
            {settings.fontSize}%
          </span>
          <button
            type="button"
            onClick={() => changeFontSize(1)}
            disabled={!canIncrease}
            aria-label="Увеличить размер шрифта"
            className="w-10 h-10 rounded-lg border border-slate-300 text-base font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            A+
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Цветовая схема</div>
        <div className="grid grid-cols-1 gap-1.5">
          {THEME_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setSettings({ theme: option.value })}
              aria-pressed={settings.theme === option.value}
              className={optionClass(settings.theme === option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Интервалы</div>
        <div className="grid grid-cols-3 gap-1.5">
          {SPACING_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setSettings({ spacing: option.value })}
              aria-pressed={settings.spacing === option.value}
              className={optionClass(settings.spacing === option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Шрифт</div>
        <div className="grid grid-cols-2 gap-1.5">
          {FONT_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setSettings({ font: option.value })}
              aria-pressed={settings.font === option.value}
              className={optionClass(settings.font === option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-1.5">
        <button
          type="button"
          onClick={() => setSettings({ hideImages: !settings.hideImages })}
          aria-pressed={settings.hideImages}
          className={optionClass(settings.hideImages)}
        >
          Скрыть изображения
        </button>
        <button
          type="button"
          onClick={() => setSettings({ underlineLinks: !settings.underlineLinks })}
          aria-pressed={settings.underlineLinks}
          className={optionClass(settings.underlineLinks)}
        >
          Подчёркивать ссылки
        </button>
      </div>
    </div>
  );
};
