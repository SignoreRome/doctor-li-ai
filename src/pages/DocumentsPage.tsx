import React from 'react';
import { FolderOpen, FileText, ExternalLink } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { LICENSE_INFO } from '../data/licenseData';
import {
  SUPERVISORY_DOCS,
  SUPERVISORY_DOCS_TITLE,
  SUPERVISORY_PROGRAM_DOC,
} from '../data/supervisoryData';

interface DocLink {
  title: string;
  href: string;
}

const DocumentList: React.FC<{ docs: DocLink[] }> = ({ docs }) => (
  <ul className="space-y-2.5">
    {docs.map((doc) => (
      <li key={doc.href}>
        <a
          href={doc.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-800 hover:border-teal-300 hover:bg-teal-50/60 hover:text-teal-800 transition-colors"
        >
          <FileText className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
          <span className="flex-1 leading-relaxed">{doc.title}</span>
          <ExternalLink className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
        </a>
      </li>
    ))}
  </ul>
);

const PATIENT_DOCS: DocLink[] = [
  {
    title: 'Договор на оказание платных стоматологических услуг',
    href: '/docs/contract-platnye-uslugi.pdf',
  },
  {
    title: 'Согласие на обработку персональных данных',
    href: '/docs/personal-data-consent.pdf',
  },
];

export const DocumentsPage: React.FC = () => {
  const regulatoryDocs: DocLink[] = [...SUPERVISORY_DOCS, SUPERVISORY_PROGRAM_DOC];

  return (
    <>
      <PageHeader
        eyebrow="Пациентам"
        title="Документы"
        description="Договор, согласие на обработку персональных данных, лицензия клиники и нормативные документы в сфере охраны здоровья."
        icon={FolderOpen}
      />

      <section className="py-10 sm:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="rounded-2xl bg-white border border-slate-200 shadow-xs p-5 sm:p-8 space-y-4">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              Документы для пациентов
            </h2>
            <DocumentList docs={PATIENT_DOCS} />
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 shadow-xs p-5 sm:p-8 space-y-4">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">Лицензия</h2>
            <DocumentList docs={LICENSE_INFO.files} />
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 shadow-xs p-5 sm:p-8 space-y-4">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              Нормативные документы
            </h2>
            <p className="text-sm text-slate-600">{SUPERVISORY_DOCS_TITLE}</p>
            <DocumentList docs={regulatoryDocs} />
          </div>
        </div>
      </section>
    </>
  );
};
