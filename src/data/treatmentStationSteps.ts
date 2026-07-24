import type { Localized } from './types';

export interface TreatmentStep {
  /** Matches the GSAP timeline label for this stage. */
  key: string;
  number?: string;
  title: Localized;
  description: Localized;
}

/** The 9 scroll stages. Text is kept here, never hardcoded in animation code. */
export const treatmentSteps: TreatmentStep[] = [
  {
    key: 'intro',
    title: {
      mk: 'Како функционира пречистителната станица',
      sq: 'Si funksionon stacioni i trajtimit',
      en: 'How the treatment station works',
    },
    description: {
      mk: 'Компактен систем за механички и биолошки третман на отпадни води.',
      sq: 'Një sistem kompakt për trajtimin mekanik dhe biologjik të ujërave të ndotura.',
      en: 'A compact system for mechanical and biological treatment of wastewater.',
    },
  },
  {
    key: 'cutaway',
    title: { mk: 'Внатрешна структура', sq: 'Struktura e brendshme', en: 'Internal structure' },
    description: {
      mk: 'Секој сегмент има прецизна улога во процесот на третман.',
      sq: 'Çdo segment ka një rol të saktë në procesin e trajtimit.',
      en: 'Each segment plays a precise role in the treatment process.',
    },
  },
  {
    key: 'inlet',
    number: '01',
    title: { mk: 'Влез на отпадна вода', sq: 'Hyrja e ujërave të ndotura', en: 'Wastewater inlet' },
    description: {
      mk: 'Отпадната вода влегува во системот преку влезниот отвор и се насочува кон примарната зона.',
      sq: 'Ujërat e ndotura hyjnë në sistem përmes hapjes hyrëse dhe drejtohen drejt zonës parësore.',
      en: 'Wastewater enters the system through the inlet and is directed to the primary zone.',
    },
  },
  {
    key: 'sedimentation',
    number: '02',
    title: { mk: 'Таложење', sq: 'Sedimentimi', en: 'Sedimentation' },
    description: {
      mk: 'Потешките честички се одвојуваат од водата и се таложат во долниот дел на резервоарот.',
      sq: 'Grimcat më të rënda ndahen nga uji dhe sedimentohen në pjesën e poshtme të rezervuarit.',
      en: 'Heavier particles separate from the water and settle in the lower part of the tank.',
    },
  },
  {
    key: 'filter',
    number: '03',
    title: {
      mk: 'Третман низ филтерскиот медиум',
      sq: 'Trajtimi përmes mediumit filtrues',
      en: 'Treatment through the filter medium',
    },
    description: {
      mk: 'Филтерскиот и носечкиот медиум создаваат контролирана средина за понатамошниот процес на прочистување.',
      sq: 'Mediumi filtrues dhe mbajtës krijojnë një mjedis të kontrolluar për procesin e mëtejshëm të pastrimit.',
      en: 'The filter and support media create a controlled environment for the further treatment process.',
    },
  },
  {
    key: 'aeration',
    number: '04',
    title: { mk: 'Аерација', sq: 'Ajrimi', en: 'Aeration' },
    description: {
      mk: 'Воздухот се внесува преку аерациониот систем за да го поддржи процесот на третман и циркулација.',
      sq: 'Ajri futet përmes sistemit të ajrimit për të mbështetur procesin e trajtimit dhe qarkullimin.',
      en: 'Air is introduced through the aeration system to support the treatment process and circulation.',
    },
  },
  {
    key: 'outlet',
    number: '05',
    title: { mk: 'Излез на третирана вода', sq: 'Dalja e ujit të trajtuar', en: 'Treated-water outlet' },
    description: {
      mk: 'По завршувањето на процесот, третираната вода се одведува преку излезниот систем.',
      sq: 'Pas përfundimit të procesit, uji i trajtuar largohet përmes sistemit dalës.',
      en: 'Once the process is complete, the treated water is discharged through the outlet system.',
    },
  },
  {
    key: 'overview',
    title: {
      mk: 'Комплетен технички преглед',
      sq: 'Përmbledhje e plotë teknike',
      en: 'Complete technical overview',
    },
    description: {
      mk: 'Јасно организирани компоненти, контролиран проток и пристап за проверка и одржување.',
      sq: 'Komponentë të organizuar qartë, rrjedhë e kontrolluar dhe qasje për inspektim e mirëmbajtje.',
      en: 'Clearly organised components, controlled flow, and access for inspection and maintenance.',
    },
  },
  {
    key: 'final',
    title: {
      mk: 'Решение приспособено на вашиот објект',
      sq: 'Zgjidhje e përshtatur objektit tuaj',
      en: 'A solution tailored to your site',
    },
    description: {
      mk: 'Контактирајте нè за избор на соодветен капацитет и услови за инсталација.',
      sq: 'Na kontaktoni për të zgjedhur kapacitetin e duhur dhe kushtet e instalimit.',
      en: 'Contact us to choose the right capacity and installation conditions.',
    },
  },
];

export const treatmentCtaLabel: Localized = {
  mk: 'Побарајте понуда',
  sq: 'Kërkoni ofertë',
  en: 'Request a quote',
};

/** Eyebrow shown above the pinned section. */
export const treatmentEyebrow: Localized = {
  mk: 'Резервоари · Пречистителна станица',
  sq: 'Rezervuarë · Stacion trajtimi',
  en: 'Tanks · Treatment station',
};
