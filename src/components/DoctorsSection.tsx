import React, { useState } from 'react';
import { DOCTORS } from '../data/clinicData';
import { Award, GraduationCap, ChevronDown, ChevronUp } from 'lucide-react';

export const DoctorsSection: React.FC = () => {
  const [expandedBioId, setExpandedBioId] = useState<string | null>(null);

  const toggleBio = (id: string) => {
    setExpandedBioId(expandedBioId === id ? null : id);
  };

  return (
    <section id="doctors" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-semibold uppercase tracking-wider text-teal-700 mb-2">
            Врачебный состав
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Опытная команда специалистов
          </h2>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DOCTORS.map((doc) => {
            const isExpanded = expandedBioId === doc.id;
            return (
              <div
                key={doc.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-all flex flex-col overflow-hidden"
              >
                {/* Doctor Photo */}
                {doc.photo ? (
                  <div className="doctor-photo aspect-[4/5] w-full bg-slate-100 overflow-hidden">
                    <img
                      src={doc.photo}
                      alt={`${doc.name} — ${doc.speciality}`}
                      width={640}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="p-6 pb-0">
                    <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-teal-600 to-cyan-700 text-white font-extrabold text-xl flex items-center justify-center shadow-md shadow-teal-700/20 shrink-0">
                      {doc.initials}
                    </div>
                  </div>
                )}

                <div className="p-6 space-y-4 flex-1">
                  <div>
                    <span className="text-xs font-semibold text-teal-700 uppercase tracking-wide block">
                      {doc.role}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 leading-snug">
                      {doc.name}
                    </h3>
                    <span className="text-xs text-slate-500 font-medium">
                      {doc.speciality}
                    </span>
                  </div>

                  {/* Experience Badge */}
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-slate-100/90 py-1.5 px-3 rounded-lg">
                    <Award className="w-4 h-4 text-teal-600 shrink-0" />
                    <span>{doc.experience}</span>
                  </div>

                  {/* Education accordions */}
                  {doc.education.length > 0 && (
                    <div className="pt-1">
                      <button
                        onClick={() => toggleBio(doc.id)}
                        className="text-xs font-semibold text-teal-700 hover:text-teal-800 flex items-center gap-1 cursor-pointer"
                      >
                        <GraduationCap className="w-3.5 h-3.5" />
                        <span>{isExpanded ? 'Скрыть образование' : 'Образование и сертификаты'}</span>
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>

                      {isExpanded && (
                        <ul className="mt-2.5 space-y-1.5 text-xs text-slate-600 border-l-2 border-teal-200 pl-3">
                          {doc.education.map((edu, idx) => (
                            <li key={idx} className="leading-snug">
                              {edu}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                </div>

                {/* Card Action */}
                <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between">
                  <div className="text-xs text-slate-400">
                    Ведёт приём
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};