import React from 'react';
import { CLINIC_INFO, PATIENT_REVIEWS, PATIENT_RULES } from '../data/clinicData';
import { ShieldCheck, FileText, Star, CheckCircle, Building2, HeartHandshake } from 'lucide-react';

export const PatientInfoSection: React.FC = () => {
  return (
    <section id="patient-info" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-16">
        
        {/* Top: Safety and Guarantee Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-teal-50/70 border border-teal-200/80 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              Стандарты АнтиСПИД и Антигепатит
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Многоступенчатая предстерилизационная обработка и автоклавирование в индивидуальных крафт-пакетах, вскрываемых в присутствии пациента.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              Официальная медицинская лицензия
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Деятельность клиники полностью сертифицирована Министерством здравоохранения Новосибирской области. Лицензия ЛО-54-01-003841.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-cyan-50/70 border border-cyan-200/80 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-600 text-white flex items-center justify-center">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              Гарантия на все работы
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Предоставляем официальную письменную гарантию на пломбы, коронки и имплантацию с выдачей паспорта установленного изделия.
            </p>
          </div>
        </div>

        {/* Middle: Patient Rules & Requirements */}
        <div>
          <div className="max-w-2xl mb-8">
            <div className="text-xs font-semibold uppercase tracking-wider text-teal-700 mb-1">
              Информация для пациентов
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Правила приёма и порядок обслуживания
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PATIENT_RULES.map((rule, idx) => (
              <div key={idx} className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                <div className="text-xs font-bold text-teal-800 uppercase tracking-wide">
                  {`0${idx + 1}. ${rule.title}`}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {rule.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Patient Reviews */}
        <div>
          <div className="max-w-2xl mb-8">
            <div className="text-xs font-semibold uppercase tracking-wider text-teal-700 mb-1">
              Отзывы пациентов
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Что говорят о клинике «Доктор Ли»
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PATIENT_REVIEWS.map((rev) => (
              <div key={rev.id} className="p-6 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[11px] text-slate-400">{rev.date}</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed italic">
                    «{rev.text}»
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-900">{rev.name}</span>
                  <span className="text-teal-700 font-medium">{rev.service}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legal requisites accordion/container from softsql.sql */}
        <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Building2 className="w-4 h-4 text-teal-700" />
            <span>Юридические реквизиты клиники</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-slate-600">
            <div>
              <span className="text-slate-400 block font-medium">Организация:</span>
              <strong className="text-slate-800">{CLINIC_INFO.legalName}</strong>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">ОГРН:</span>
              <span className="text-slate-800 font-mono tabular-nums">{CLINIC_INFO.ogrn}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">ИНН / КПП:</span>
              <span className="text-slate-800 font-mono tabular-nums">{CLINIC_INFO.inn} / {CLINIC_INFO.kpp}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Юридический адрес:</span>
              <span className="text-slate-800">{CLINIC_INFO.address}</span>
            </div>
            <div className="sm:col-span-2">
              <span className="text-slate-400 block font-medium">Банк:</span>
              <span className="text-slate-800">{CLINIC_INFO.bank}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Расчетный счет:</span>
              <span className="text-slate-800 font-mono tabular-nums">{CLINIC_INFO.account}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">БИК:</span>
              <span className="text-slate-800 font-mono tabular-nums">{CLINIC_INFO.bik}</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
