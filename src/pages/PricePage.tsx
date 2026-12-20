import React from 'react';
import { Receipt, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PRICE_META, PRICE_SECTIONS } from '../data/priceData';

export const PricePage: React.FC = () => {
  return (
    <>
      <PageHeader
        eyebrow="Прейскурант"
        title={PRICE_META.title}
        description={`Утверждаю: ${PRICE_META.approvedBy}. Дата утверждения: ${PRICE_META.approvedDate}.`}
        icon={Receipt}
      />

      <section className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="rounded-2xl bg-teal-50/70 border border-teal-200/80 p-5 sm:p-6 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
            <div className="text-sm text-slate-700 space-y-1">
              <div className="font-semibold text-teal-900">Официальный прейскурант клиники</div>
              <div>
                Утверждаю: <span className="font-semibold text-slate-900">{PRICE_META.approvedBy}</span>{' '}
                · Дата: <span className="font-semibold text-slate-900">{PRICE_META.approvedDate}</span>
              </div>
            </div>
          </div>

          {PRICE_SECTIONS.map((section) => (
            <div
              key={section.title}
              className="rounded-2xl bg-white border border-slate-200 shadow-xs overflow-hidden"
            >
              <div className="px-5 sm:px-6 py-4 bg-slate-50 border-b border-slate-200">
                <h2 className="text-base sm:text-lg font-bold text-slate-900">{section.title}</h2>
                {section.note && (
                  <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">{section.note}</p>
                )}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wider text-slate-500">
                      <th className="px-4 sm:px-6 py-3 font-semibold w-16">№</th>
                      <th className="px-4 py-3 font-semibold w-40">Код</th>
                      <th className="px-4 py-3 font-semibold">Наименование</th>
                      <th className="px-4 sm:px-6 py-3 font-semibold text-right w-36">
                        Стоимость
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {section.items.map((item, idx) => (
                      <tr key={`${item.n}-${idx}`} className="hover:bg-slate-50/70">
                        <td className="px-4 sm:px-6 py-3 text-slate-500 tabular-nums align-top">
                          {item.n}
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-500 font-mono align-top whitespace-nowrap">
                          {item.code}
                        </td>
                        <td className="px-4 py-3 text-slate-800 leading-relaxed align-top">
                          {item.name}
                        </td>
                        <td className="px-4 sm:px-6 py-3 text-right font-semibold text-slate-900 tabular-nums align-top whitespace-nowrap">
                          {item.price}
                          {item.price !== 'бесплатно' && (
                            <span className="ml-1 text-xs font-normal text-slate-500">₽</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          <div className="rounded-2xl bg-slate-100 border border-slate-200 p-5 sm:p-6 text-sm text-slate-600 leading-relaxed">
            {PRICE_META.footerNote}
          </div>
        </div>
      </section>
    </>
  );
};
