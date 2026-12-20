import React from 'react';
import { FileText, ExternalLink, BadgeCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { LICENSE_INFO } from '../data/licenseData';

interface InfoRowProps {
  label: string;
  value: React.ReactNode;
}

const InfoRow: React.FC<InfoRowProps> = ({ label, value }) => (
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-3 border-b border-slate-100 last:border-b-0">
    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 sm:pt-0.5">
      {label}
    </dt>
    <dd className="sm:col-span-2 text-sm text-slate-800 leading-relaxed">{value}</dd>
  </div>
);

export const LicensePage: React.FC = () => {
  return (
    <>
      <PageHeader
        eyebrow="Пациентам"
        title="Лицензия на осуществление медицинской деятельности"
        icon={BadgeCheck}
      />

      <section className="py-10 sm:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="rounded-2xl bg-white border border-slate-200 shadow-xs p-5 sm:p-8">
            <dl>
              <InfoRow label="Номер лицензии" value={LICENSE_INFO.number} />
              <InfoRow label="Дата выдачи" value={LICENSE_INFO.date} />
              <InfoRow label="Бланк" value={LICENSE_INFO.blank} />
              <InfoRow label="Кем выдана" value={LICENSE_INFO.issuedBy} />
              <InfoRow label="Деятельность" value={LICENSE_INFO.activity} />
              <InfoRow label="Наименование" value={LICENSE_INFO.legalName} />
              <InfoRow label="ОГРН" value={LICENSE_INFO.ogrn} />
              <InfoRow label="ИНН" value={LICENSE_INFO.inn} />
              <InfoRow label="Адрес" value={LICENSE_INFO.address} />
              <InfoRow label="Место осуществления" value={LICENSE_INFO.placeOfActivity} />
              <InfoRow label="Срок действия" value={LICENSE_INFO.validity} />
              <InfoRow label="Основание" value={LICENSE_INFO.basis} />
              <InfoRow label="Приложение" value={LICENSE_INFO.appendix} />
              <InfoRow
                label="Виды работ (услуг)"
                value={
                  <div className="space-y-2">
                    <div className="text-slate-600">{LICENSE_INFO.servicesTitle}</div>
                    <ul className="space-y-2 list-disc pl-5">
                      {LICENSE_INFO.services.map((service, idx) => (
                        <li key={idx}>{service}</li>
                      ))}
                    </ul>
                  </div>
                }
              />
            </dl>
          </div>

          <div className="rounded-2xl bg-teal-50/70 border border-teal-200/80 p-5 sm:p-8 space-y-4">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">Документы лицензии</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {LICENSE_INFO.files.map((file) => (
                <a
                  key={file.href}
                  href={file.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded-xl bg-white border border-teal-200 px-4 py-4 text-sm font-medium text-slate-800 hover:border-teal-400 hover:text-teal-800 transition-colors"
                >
                  <FileText className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                  <span className="flex-1 leading-relaxed">{file.title}</span>
                  <ExternalLink className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
