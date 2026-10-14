import React, { useState, useEffect } from 'react';
import { SERVICES, DOCTORS, CLINIC_INFO } from '../data/clinicData';
import { X, Calendar, Clock, User, Phone, CheckCircle2, MessageSquare, ArrowRight, ShieldCheck } from 'lucide-react';

export interface BookingData {
  id: string;
  patientName: string;
  phone: string;
  serviceId: string;
  serviceTitle: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  comment: string;
  createdAt: string;
  status: 'new' | 'confirmed' | 'cancelled';
}

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefill?: {
    serviceId?: string;
    doctorId?: string;
    comment?: string;
  };
  onBookingSuccess: (booking: BookingData) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  prefill,
  onBookingSuccess
}) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(prefill?.serviceId || SERVICES[0].id);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(prefill?.doctorId || 'any');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('11:00');
  const [patientName, setPatientName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [comment, setComment] = useState<string>(prefill?.comment || '');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [lastBooking, setLastBooking] = useState<BookingData | null>(null);

  // Set default date to tomorrow (or Monday if weekend)
  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    // If weekend, move to next Monday
    if (tomorrow.getDay() === 0) tomorrow.setDate(tomorrow.getDate() + 1); // Sunday -> Monday
    if (tomorrow.getDay() === 6) tomorrow.setDate(tomorrow.getDate() + 2); // Saturday -> Monday
    setSelectedDate(tomorrow.toISOString().split('T')[0]);
  }, []);

  useEffect(() => {
    if (prefill) {
      if (prefill.serviceId) setSelectedServiceId(prefill.serviceId);
      if (prefill.doctorId) setSelectedDoctorId(prefill.doctorId);
      if (prefill.comment) setComment(prefill.comment);
    }
  }, [prefill]);

  if (!isOpen) return null;

  const timeSlots = [
    '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'
  ];

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setPhone(val);
    if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
  };

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!patientName.trim()) {
      errs.patientName = 'Пожалуйста, введите ваше имя';
    }
    const cleanPhone = phone.replace(/[^\d+]/g, '');
    if (cleanPhone.length < 10) {
      errs.phone = 'Пожалуйста, укажите корректный номер телефона (не менее 10 цифр)';
    }
    if (!selectedDate) {
      errs.selectedDate = 'Выберите дату приёма';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const currentService = SERVICES.find((s) => s.id === selectedServiceId);
    const currentDoctor = DOCTORS.find((d) => d.id === selectedDoctorId);

    const bookingRecord: BookingData = {
      id: `DL-${Date.now().toString().slice(-6)}`,
      patientName: patientName.trim(),
      phone: phone.trim(),
      serviceId: selectedServiceId,
      serviceTitle: currentService ? currentService.title : 'Консультация стоматолога',
      doctorId: selectedDoctorId,
      doctorName: currentDoctor ? currentDoctor.name : 'Любой свободный специалист',
      date: selectedDate,
      time: selectedTime,
      comment: comment.trim(),
      createdAt: new Date().toLocaleString('ru-RU'),
      status: 'new'
    };

    // Save to local storage
    try {
      const existing = JSON.parse(localStorage.getItem('doctor_li_appointments') || '[]');
      existing.unshift(bookingRecord);
      localStorage.setItem('doctor_li_appointments', JSON.stringify(existing));
    } catch {
      // ignore storage errors
    }

    setLastBooking(bookingRecord);
    setIsSubmitted(true);
    onBookingSuccess(bookingRecord);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition-colors"
          aria-label="Закрыть"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div>
            {/* Header */}
            <div className="mb-6 space-y-1 pr-8">
              <span className="text-xs font-semibold text-teal-700 uppercase tracking-wider block">
                Онлайн-запись в клинику
              </span>
              <h3 className="text-2xl font-bold text-slate-900">
                Запись на консультацию и приём
              </h3>
              <p className="text-xs text-slate-500">
                Администратор клиники свяжется с вами в течение 15 минут для подтверждения времени.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Select Service */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 block">
                  Интересующая услуга / направление
                </label>
                <select
                  value={selectedServiceId}
                  onChange={(e) => setSelectedServiceId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 text-slate-900"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title} ({s.priceLabel})
                    </option>
                  ))}
                </select>
              </div>

              {/* Select Doctor */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 block">
                  Лечащий врач (по желанию)
                </label>
                <select
                  value={selectedDoctorId}
                  onChange={(e) => setSelectedDoctorId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 text-slate-900"
                >
                  <option value="any">Любой свободный специалист клиники</option>
                  {DOCTORS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} — {d.speciality}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date & Time Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 block">
                    Желаемая дата приёма
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 text-slate-900"
                  />
                  {errors.selectedDate && (
                    <p className="text-[11px] text-red-500">{errors.selectedDate}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 block">
                    Удобное время (Пн–Пт 10:00–20:00)
                  </label>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 text-slate-900"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Patient Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 block">
                  ФИО пациента *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => {
                      setPatientName(e.target.value);
                      if (errors.patientName) setErrors((prev) => ({ ...prev, patientName: '' }));
                    }}
                    placeholder="Например, Иванов Алексей Сергеевич"
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 text-slate-900"
                  />
                </div>
                {errors.patientName && (
                  <p className="text-[11px] text-red-500">{errors.patientName}</p>
                )}
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 block">
                  Контактный телефон *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={handlePhoneChange}
                    placeholder="+7 (___) ___-__-__"
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 text-slate-900 tabular-nums"
                  />
                </div>
                {errors.phone && (
                  <p className="text-[11px] text-red-500">{errors.phone}</p>
                )}
              </div>

              {/* Comment / Symptoms */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 block">
                  Жалобы или пожелания (необязательно)
                </label>
                <textarea
                  rows={2}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Опишите ваши симптомы или приложите расчет из калькулятора..."
                  className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 text-slate-900 resize-none"
                />
              </div>

              {/* Trust privacy note */}
              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0" />
                <span>
                  Нажимая «Записаться», вы соглашаетесь на обработку персональных данных в соответствии с ФЗ-152.
                </span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3.5 px-4 text-sm font-bold text-white bg-linear-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 rounded-xl shadow-md shadow-teal-600/20 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Подтвердить запись на приём</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </form>
          </div>
        ) : (
          /* Confirmation State */
          <div className="text-center py-6 space-y-6 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                Заявка #{lastBooking?.id} принята!
              </span>
              <h3 className="text-2xl font-bold text-slate-900">
                Ждём вас на приёме, {lastBooking?.patientName}!
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Мы забронировали для вас время: <br />
                <strong className="text-slate-900">{lastBooking?.date} в {lastBooking?.time}</strong>
                <br />
                <span className="text-xs text-slate-500">
                  Врач: {lastBooking?.doctorName} · {lastBooking?.serviceTitle}
                </span>
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-left text-xs text-slate-600 space-y-2">
              <div className="font-semibold text-slate-900">Памятка пациенту:</div>
              <ul className="space-y-1 list-disc list-inside">
                <li>Адрес: г. Новосибирск, ул. Сибиряков-Гвардейцев, д. 63, комн. 8</li>
                <li>Пожалуйста, подойдите за 10 минут до приёма для оформления документов</li>
                <li>Телефон клиники: {CLINIC_INFO.phoneLandline}</li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href={`https://wa.me/79059390039?text=${encodeURIComponent(
                  `Здравствуйте! Я оформил(а) запись #${lastBooking?.id} на сайте клиники «Доктор Ли» на ${lastBooking?.date} в ${lastBooking?.time}. Имя: ${lastBooking?.patientName}.`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Написать в WhatsApp клиники</span>
              </a>

              <button
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
              >
                Вернуться на сайт
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
