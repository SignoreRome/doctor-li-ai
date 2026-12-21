import React from 'react';
import {
  ShieldCheck,
  MapPin,
  Phone,
  PhoneCall,
  Mail,
  Globe,
  Info,
  Clock,
  FileText,
  ExternalLink,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  SUPERVISORY_INTRO,
  SUPERVISORY_ORGS,
  SUPERVISORY_SCHEDULE_TITLE,
  SUPERVISORY_SCHEDULE,
  SUPERVISORY_DOCS_TITLE,
  SUPERVISORY_DOCS,
  SUPERVISORY_PROGRAM_NOTE,
  SUPERVISORY_PROGRAM_DOC,
} from '../data/supervisoryData';

export const SupervisoryPage: React.FC = () => {
  return (
    <>
      <PageHeader
        eyebrow="Пациентам"
        title="Надзорные органы"
        description={SUPERVISORY_INTRO}
        icon={ShieldCheck}
      />

      <section className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {SUPERVISORY_ORGS.map((org) => (
              <div
                key={org.name}
                className="rounded-2xl bg-white border border-slate-200 shadow-xs p-5 sm:p-6 space-y-4"
              >
                <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                  {org.name}
                </h2>

                <div className="space-y-2.5 text-sm text-slate-700">
                  {org.address && (
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <span>{org.address}</span>
                    </div>
                  )}

                  {org.phones && org.phones.length > 0 && (
                    <div className="flex items-start gap-2.5">
                      <Phone className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        {org.phones.map((phone, idx) => (
                          <div key={idx}>{phone}</div>
                        ))}
                      </div>
                    </div>
                  )}

                  {org.hotline && (
                    <div className="flex items-center gap-2.5">
                      <PhoneCall className="w-4 h-4 text-teal-600 shrink-0" />
                      <span>
                        Горячая линия:{' '}
                        <a
                          href={`tel:${org.hotline.replace(/[^\d+]/g, '')}`}
                          className="font-semibold text-teal-700 hover:underline tabular-nums"
                        >
                          {org.hotline}
                        </a>
                      </span>
                    </div>
                  )}

                  {org.emails && org.emails.length > 0 && (
                    <div className="flex items-start gap-2.5">
                      <Mail className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <div className="space-y-1 min-w-0">
                        {org.emails.map((email) => (
                          <div key={email} className="break-all">
                            <a
                              href={`mailto:${email}`}
                              className="text-teal-700 hover:underline"
                            >
                              {email}
                            </a>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {org.url && (
                    <div className="flex items-start gap-2.5">
                      <Globe className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <a
                        href={org.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal-700 hover:underline break-all"
                      >
                        {org.url}
                      </a>
                    </div>
                  )}

                  {org.extra && org.extra.length > 0 && (
                    <div className="flex items-start gap-2.5">
                      <Info className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <div className="space-y-1 text-slate-600">
                        {org.extra.map((line, idx) => (
                          <div key={idx}>{line}</div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Schedule */}
          <div className="rounded-2xl bg-white border border-slate-200 shadow-xs overflow-hidden">
            <div className="px-5 sm:px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-start gap-2.5">
              <Clock className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
              <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                {SUPERVISORY_SCHEDULE_TITLE}
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm">
                <caption className="sr-only">График работы приёмной Росздравнадзора по Новосибирской области</caption>
                <thead>
                  <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wider text-slate-500">
                    <th scope="col" className="px-5 sm:px-6 py-3 font-semibold">День недели</th>
                    <th scope="col" className="px-5 py-3 font-semibold">Режим работы</th>
                    <th scope="col" className="px-5 sm:px-6 py-3 font-semibold">Перерыв</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {SUPERVISORY_SCHEDULE.map((row) => (
                    <tr key={row.day} className="hover:bg-slate-50/70">
                      <td className="px-5 sm:px-6 py-3 text-slate-800 capitalize">{row.day}</td>
                      <td className="px-5 py-3 text-slate-800 tabular-nums">{row.hours}</td>
                      <td className="px-5 sm:px-6 py-3 text-slate-600 tabular-nums">{row.break}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Docs */}
          <div className="rounded-2xl bg-white border border-slate-200 shadow-xs p-5 sm:p-8 space-y-4">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              {SUPERVISORY_DOCS_TITLE}
            </h2>
            <ul className="space-y-2.5">
              {SUPERVISORY_DOCS.map((doc) => (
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
          </div>

          {/* Program */}
          <div className="rounded-2xl bg-teal-50/70 border border-teal-200/80 p-5 sm:p-8 space-y-4">
            <p className="text-sm text-slate-700 leading-relaxed">{SUPERVISORY_PROGRAM_NOTE}</p>
            <a
              href={SUPERVISORY_PROGRAM_DOC.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-start gap-2.5 rounded-xl bg-white border border-teal-200 px-4 py-3 text-sm font-medium text-teal-800 hover:bg-teal-100/60 transition-colors"
            >
              <FileText className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
              <span className="leading-relaxed">{SUPERVISORY_PROGRAM_DOC.title}</span>
              <ExternalLink className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
