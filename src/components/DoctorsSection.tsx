import React, { useState } from 'react';
import { DOCTORS, Doctor } from '../data/clinicData';
import { Award, GraduationCap, Calendar, Check, ChevronDown, ChevronUp, UserCheck } from 'lucide-react';

interface DoctorsSectionProps {
  onSelectDoctorForBooking: (doctorId: string) => void;
}

export const DoctorsSection: React.FC<DoctorsSectionProps> = ({ onSelectDoctorForBooking }) => {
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
          <p className="mt-3 text-slate-600 leading-relaxed text-base">
            Главный врач и ведущие доктора клиники «Доктор Ли» обладают многолетним практическим стажем, 
            регулярно повышают квалификацию и применяют бережные передовые методики лечения.
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DOCTORS.map((doc) => {
            const isExpanded = expandedBioId === doc.id;
            return (
              <div
                key={doc.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
              >
                <div className="p-6 space-y-4">
                  
                  {/* Doctor Avatar Badge (Stylized Medical Emblem with Initials) */}
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-teal-600 to-cyan-700 text-white font-extrabold text-xl flex items-center justify-center shadow-md shadow-teal-700/20 shrink-0">
                      {doc.initials}
                    </div>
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
                  </div>

                  {/* Experience Badge */}
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-slate-100/90 py-1.5 px-3 rounded-lg">
                    <Award className="w-4 h-4 text-teal-600 shrink-0" />
                    <span>{doc.experience}</span>
                  </div>

                  {/* Bio */}
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {doc.bio}
                  </p>

                  {/* Education accordions */}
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

                </div>

                {/* Card Action */}
                <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between">
                  <div className="text-xs text-slate-400">
                    Приём по записи
                  </div>

                  <button
                    onClick={() => onSelectDoctorForBooking(doc.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Записаться к врачу</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
