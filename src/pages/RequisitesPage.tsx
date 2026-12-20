import React from 'react';
import { Building2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CLINIC_INFO } from '../data/clinicData';

const ROWS: { label: string; value: string; href?: string; mono?: boolean }[] = [
  { label: 'Наименование', value: CLINIC_INFO.legalName },
  { label: 'ИНН', value: CLINIC_INFO.inn, mono: true },
  { label: 'КПП', value: CLINIC_INFO.kpp, mono: true },
  { label: 'ОГРН', value: CLINIC_INFO.ogrn, mono: true },
  { label: 'Юридический адрес', value: CLINIC_INFO.address },
  { label: 'Банк', value: CLINIC_INFO.bank },
  { label: 'Расчётный счёт', value: CLINIC_INFO.account, mono: true },
  { label: 'Корреспондентский счёт', value: CLINIC_INFO.corrAccount, mono: true },
  { label: 'БИК', value: CLINIC_INFO.bik, mono: true },
  { label: 'Телефон', value: CLINIC_INFO.phoneLandline, href: `tel:${CLINIC_INFO.phoneLandline}` },
  { label: 'E-mail', value: CLINIC_INFO.email, href: `mailto:${CLINIC_INFO.email}` },
];

export const RequisitesPage: React.FC = () => {
  return (
    <>
      <PageHeader
        eyebrow="Пациентам"
        title="Реквизиты клиники"
        description="Юридические и банковские реквизиты ООО «Доктор Ли»."
        icon={Building2}
      />

      <section className="py-10 sm:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <div className="rounded-2xl bg-white border border-slate-200 shadow-xs p-5 sm:p-8">
            <dl>
              {ROWS.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-3 border-b border-slate-100 last:border-b-0"
                >
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 sm:pt-0.5">
                    {row.label}
                  </dt>
                  <dd
                    className={`sm:col-span-2 text-sm text-slate-800 leading-relaxed ${
                      row.mono ? 'font-mono tabular-nums' : ''
                    }`}
                  >
                    {row.href ? (
                      <a href={row.href} className="text-teal-700 hover:underline">
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
};
