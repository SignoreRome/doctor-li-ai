// Раздел «Надзорные органы» — перенесён с clinicache.ru/pacientam (вкладка «Надзорные органы»),
// наименование клиники заменено на ООО «Доктор Ли», PDF-документы скачаны на сайт.

export interface SupervisoryOrg {
  name: string;
  url?: string;
  address?: string;
  phones?: string[];
  emails?: string[];
  hotline?: string;
  extra?: string[];
}

export interface SupervisoryScheduleRow {
  day: string;
  hours: string;
  break: string;
}

export const SUPERVISORY_INTRO =
  'Адреса и контактные телефоны органа исполнительной власти Новосибирской области в сфере охраны здоровья, ' +
  'территориального органа Федеральной службы по надзору в сфере здравоохранения, территориального органа ' +
  'Федеральной службы по надзору в сфере защиты прав потребителей и благополучия человека';

export const SUPERVISORY_ORGS: SupervisoryOrg[] = [
  {
    name: 'Министерство здравоохранения Новосибирской области',
    address: '630007, г. Новосибирск, ул. Красный проспект, 18',
    phones: [
      'Тел.: 8 (383) 220-26-78',
      'Приемная министра: 8 (383) 238 63 68',
      'Канцелярия (служебная переписка): факс 8 (383) 238 66 40',
      'Горячая линия министерства: 8 (383) 238 63 63',
      'Справочный телефон по обращениям граждан: 8 (383) 296 97 14',
    ],
    emails: ['upravlenie@54.rospotrebnadzor.ru', 'zdrav@obladm.nso.ru'],
    hotline: '8800-350-50-60',
  },
  {
    name: 'Управление Росздравнадзора по Новосибирской области',
    address: 'г. Новосибирск, Красный проспект, 11, 1-й этаж.',
    emails: ['priemnaya@reg54.roszdravnadzor.ru'],
  },
  {
    name: 'Управление Федеральной службы по надзору в сфере защиты прав потребителей и благополучия человека по Новосибирской области',
    address: '630132, г. Новосибирск, ул. Челюскинцев, 7а,',
    phones: ['Тел.: (383) 220-26-78'],
    emails: ['upravlenie@54.rospotrebnadzor.ru'],
    hotline: '8800-350-50-60',
  },
  {
    name: 'Отдел потребительского рынка и защиты прав потребителей администрации Ленинского района',
    url: 'https://novo-sibirsk.ru/adm/lenin/structure/lenin-market/',
    address: 'Ул. Станиславского, д.6-а, каб № 311',
    phones: ['(383) 228-84-15, (383) 228-84-16'],
    extra: ['Пн.9.00-18.00, Ср. 9.00-18.00, Чт. 9.00-18.00, Перерыв 13.00-13.48'],
  },
];

export const SUPERVISORY_SCHEDULE_TITLE =
  'График работы приёмной Территориального органа Росздравнадзора по Новосибирской области:';

export const SUPERVISORY_SCHEDULE: SupervisoryScheduleRow[] = [
  { day: 'понедельник', hours: '8.30 – 17.30', break: '12.30 -13.15' },
  { day: 'вторник', hours: '8.30 – 17.30', break: '12.30 -13.15' },
  { day: 'среда', hours: '8.30 – 17.30', break: '12.30 -13.15' },
  { day: 'четверг', hours: '8.30 – 16.15', break: '12.30 -13.15' },
  { day: 'пятница', hours: '8.30 – 16.15', break: '12.30 -13.15' },
];

export interface SupervisoryDoc {
  title: string;
  href: string;
}

export const SUPERVISORY_DOCS_TITLE = 'Информация о правах и обязанностях граждан в сфере охраны здоровья';

export const SUPERVISORY_DOCS: SupervisoryDoc[] = [
  {
    title: 'О территориальной программе государственных гарантий бесплатного оказания гражданам медицинской помощи в Новосибирской области',
    href: '/docs/supervisory/O-territorialnoj-programme-gosudarstvennyh-garantij-besplatnogo-okazania-grazdanam-medicinskoj-pomosi-v-Novosibirskoj-oblasti.pdf',
  },
  {
    title: 'Об утверждении Правил предоставления медицинскими организациями платных медицинских услуг',
    href: '/docs/supervisory/Ob_utverzdenii_Pravil_predostavlenia_medicinskimi_organizaciami_platnyh_medicinskih_uslug.pdf',
  },
  {
    title: 'Перечень жизненно необходимых и важнейших лекарственных препаратов',
    href: '/docs/supervisory/Perecen-ziznenno-neobhodimyh-i-vaznejsih-lekarstvennyh-preparatov.pdf',
  },
  {
    title: 'Федеральный закон от 21.11.2011 N 323-ФЗ Об основах охраны здоровья граждан в Российской Федерации',
    href: '/docs/supervisory/Federalnyj-zakon-ot-21.11.2011-n-323-FZ-Ob_osnovah_ohrany_zdorova_grazdan_v_Rossijskoj_Federacii.pdf',
  },
  {
    title: 'Закон РФ от 07.02.1992 N 2300-1 О защите прав потребителей',
    href: '/docs/supervisory/Zakon-RF-ot-07.02.1992-n-2300-1-O_zasite_prav_potrebitelej.pdf',
  },
];

export const SUPERVISORY_PROGRAM_NOTE =
  'Программа государственных гарантий бесплатного оказания гражданам медицинской помощи. ' +
  'Порядок и условие предоставления медицинской помощи в соответствии с программой оказания бесплатной помощи — ' +
  'ООО «Доктор Ли» не участвует в программе бесплатного оказания медицинской помощи гражданам РФ ' +
  'на территории Новосибирской области.';

export const SUPERVISORY_PROGRAM_DOC: SupervisoryDoc = {
  title: 'О Программе государственных гарантий бесплатного оказания гражданам медицинской помощи на 2026 год',
  href: '/docs/supervisory/O-Programme_gosudarstvennyh-garantij_besplatnogo_okazania_grazdanam_medicinskoj_pomosi_na_2026_god_i.pdf',
};
