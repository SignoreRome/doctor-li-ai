import React from 'react';
import { ScrollText } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { RULES_TITLE, RULES_PREAMBLE, RULES_SECTIONS } from '../data/rulesData';

export const RulesPage: React.FC = () => {
  return (
    <>
      <PageHeader eyebrow="Пациентам" title={RULES_TITLE} icon={ScrollText} />

      <section className="py-10 sm:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            {RULES_PREAMBLE.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {RULES_SECTIONS.map((section) => (
            <article
              key={section.heading}
              className="rounded-2xl bg-white border border-slate-200 shadow-xs p-5 sm:p-8 space-y-5"
            >
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">{section.heading}</h2>

              {section.intro && (
                <p className="text-sm text-slate-700 leading-relaxed">{section.intro}</p>
              )}

              {section.defs && (
                <dl className="space-y-3">
                  {section.defs.map((def) => (
                    <div
                      key={def.term}
                      className="rounded-xl bg-slate-50 border border-slate-200 p-4"
                    >
                      <dt className="font-semibold text-teal-800 text-sm">{def.term}</dt>
                      <dd className="mt-1 text-sm text-slate-700 leading-relaxed">{def.text}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {section.list && (
                <ul className="space-y-2 text-sm text-slate-700 leading-relaxed list-disc pl-5">
                  {section.list.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}

              {section.lists && (
                <div className="space-y-6">
                  {section.lists.map((list) => (
                    <div key={list.title} className="space-y-2">
                      <h3 className="text-sm font-bold text-slate-900">{list.title}</h3>
                      <ul className="space-y-2 text-sm text-slate-700 leading-relaxed list-disc pl-5">
                        {list.items.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {section.paragraphs && (
                <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                  {section.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              )}

              {section.after && (
                <p className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-900 leading-relaxed">
                  {section.after}
                </p>
              )}
            </article>
          ))}
        </div>
      </section>
    </>
  );
};
