import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileQuestion } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-2xl mx-auto px-4 sm:px-8 text-center space-y-5">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-linear-to-br from-teal-500 to-cyan-600 text-white flex items-center justify-center shadow-sm shadow-teal-500/20">
          <FileQuestion className="w-8 h-8" />
        </div>
        <div className="text-5xl font-extrabold text-slate-900 tracking-tight">404</div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Страница не найдена</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Возможно, страница была перемещена или удалена. Вернитесь на главную страницу клиники.
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-teal-700 hover:bg-teal-800 px-5 py-3 text-sm font-semibold text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            На главную
          </Link>
        </div>
      </div>
    </section>
  );
};
