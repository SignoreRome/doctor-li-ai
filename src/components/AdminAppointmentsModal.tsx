import React, { useState } from 'react';
import { BookingData } from './BookingModal';
import { X, Calendar, User, Phone, Check, Trash2, Download, Filter } from 'lucide-react';

interface AdminAppointmentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointments: BookingData[];
  onUpdateStatus: (id: string, newStatus: 'new' | 'confirmed' | 'cancelled') => void;
  onDeleteBooking: (id: string) => void;
  onClearAll: () => void;
}

export const AdminAppointmentsModal: React.FC<AdminAppointmentsModalProps> = ({
  isOpen,
  onClose,
  appointments,
  onUpdateStatus,
  onDeleteBooking,
  onClearAll
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('all');

  if (!isOpen) return null;

  const filtered = appointments.filter((app) => {
    if (filterStatus === 'all') return true;
    return app.status === filterStatus;
  });

  const exportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(appointments, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `doctor_li_appointments_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-slate-200 flex flex-col">
        
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-200 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-teal-700 uppercase tracking-wider block">
              Журнал приёма
            </span>
            <h3 className="text-xl font-bold text-slate-900">
              Заявки на приём пациентов ({appointments.length})
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {appointments.length > 0 && (
              <button
                onClick={exportJSON}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                title="Экспорт в JSON"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Экспорт</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filters strip */}
        <div className="px-6 py-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                filterStatus === 'all' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              Все ({appointments.length})
            </button>
            <button
              onClick={() => setFilterStatus('new')}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                filterStatus === 'new' ? 'bg-amber-600 text-white' : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              Новые ({appointments.filter((a) => a.status === 'new').length})
            </button>
            <button
              onClick={() => setFilterStatus('confirmed')}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                filterStatus === 'confirmed' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              Подтверждены ({appointments.filter((a) => a.status === 'confirmed').length})
            </button>
          </div>

          {appointments.length > 0 && (
            <button
              onClick={onClearAll}
              className="text-red-600 hover:text-red-800 text-xs font-medium transition-colors"
            >
              Очистить журнал
            </button>
          )}
        </div>

        {/* Content list */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {filtered.length > 0 ? (
            filtered.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs hover:border-teal-300 transition-colors space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">{item.patientName}</span>
                    <span className="text-xs text-slate-400">· #{item.id}</span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                        item.status === 'confirmed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : item.status === 'cancelled'
                          ? 'bg-slate-100 text-slate-600 line-through'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {item.status === 'confirmed' ? 'Подтвержден' : item.status === 'cancelled' ? 'Отменен' : 'Новый'}
                    </span>
                  </div>

                  <span className="text-xs text-slate-400">{item.createdAt}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-600">
                  <div>
                    <span className="text-slate-400 block font-medium">Телефон:</span>
                    <a href={`tel:${item.phone}`} className="font-bold text-teal-800 hover:underline">
                      {item.phone}
                    </a>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Услуга:</span>
                    <span className="text-slate-800 font-medium">{item.serviceTitle}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Дата и время:</span>
                    <span className="text-slate-900 font-bold">{item.date} в {item.time}</span>
                  </div>
                </div>

                {item.comment && (
                  <div className="text-xs bg-slate-50 p-2.5 rounded-lg text-slate-700">
                    <span className="text-slate-400 font-medium block">Комментарий:</span>
                    {item.comment}
                  </div>
                )}

                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-2">
                    {item.status !== 'confirmed' && (
                      <button
                        onClick={() => onUpdateStatus(item.id, 'confirmed')}
                        className="px-2.5 py-1 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-md transition-colors"
                      >
                        Подтвердить
                      </button>
                    )}
                    {item.status !== 'cancelled' && (
                      <button
                        onClick={() => onUpdateStatus(item.id, 'cancelled')}
                        className="px-2.5 py-1 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors"
                      >
                        Отменить
                      </button>
                    )}
                  </div>

                  <button
                    onClick={() => onDeleteBooking(item.id)}
                    className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                    title="Удалить запись"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-slate-500 text-sm">
              Пока нет записей с выбранным статусом. Новые заявки через онлайн-форму отобразятся здесь.
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 rounded-lg transition-colors"
          >
            Закрыть
          </button>
        </div>

      </div>
    </div>
  );
};
