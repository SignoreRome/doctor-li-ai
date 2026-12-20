import React from 'react';
import { Receipt, Download, FileText } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';

export const PricePage: React.FC = () => {
  return (
    <>
      <PageHeader
        eyebrow="Прейскурант"
        title="Прейскурант платных медицинских услуг"
        description="Прейскурант платных медицинских услуг ООО «Доктор Ли», утверждён 01.09.2026."
        icon={Receipt}
      />

      <section className="py-10 sm:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <div className="rounded-2xl bg-white border border-slate-200 shadow-xs p-5 sm:p-8 space-y-5">
            <div className="space-y-1.5">
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Прейскурант платных медицинских услуг
              </h2>
              <p className="text-sm text-slate-600">
                Утверждаю: Директор ООО «Доктор Ли» В. В. Ли · 01.09.2026
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <a
                href="/docs/price.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700 transition-colors"
              >
                <Download className="w-4 h-4 shrink-0" />
                Скачать прайс (PDF)
              </a>
              <a
                href="/docs/price-01-09-2026.doc"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-5 py-3 text-sm font-medium text-slate-800 hover:border-teal-300 hover:bg-teal-50/60 hover:text-teal-800 transition-colors"
              >
                <FileText className="w-4 h-4 text-teal-600 shrink-0" />
                Исходный файл (.doc)
              </a>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              Окончательная цена услуги устанавливается врачом, после общего выбора с пациентом
              метода лечения и конструкции протезирования.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
