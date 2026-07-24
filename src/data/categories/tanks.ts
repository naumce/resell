import type { Category } from '../types';

/**
 * Second category with full engineering + configurator data — proves the template
 * generalises from "flow" (pools) to "capacity / containment" (tanks).
 * Metaphor: volume filling and being contained.
 */
export const tanks: Category = {
  slug: 'rezervoari',
  order: 3,
  accent: '#2E8C7A',
  metaphor: 'volume filling a sealed, ribbed container',
  name: { mk: 'Резервоари', sq: 'Rezervuarë', en: 'Tanks & Reservoirs' },
  eyebrow: {
    mk: 'Резервоари и станици за третман на вода',
    sq: 'Rezervuarë dhe stacione për trajtimin e ujit',
    en: 'Tanks and water-treatment stations',
  },
  headline: { mk: 'Водата, безбедно складирана.', sq: 'Uji, i ruajtur me siguri.', en: 'Water, safely stored.' },
  support: {
    mk: 'Резервоари за домаќинства и индустрија, како и станици за прочистување и третман на отпадни води — армиран полиестер обликуван за долготраен контакт со течности.',
    sq: 'Rezervuarë për amvisëri dhe industri, si dhe stacione për pastrimin dhe trajtimin e ujërave të ndotura — poliester i armuar i formësuar për kontakt afatgjatë me lëngjet.',
    en: 'Tanks for households and industry, plus purification and wastewater-treatment stations — reinforced polyester shaped for long-term contact with liquids.',
  },
  primaryCta: 'quote',
  object: {
    title: { mk: 'Затворено тело за течности', sq: 'Trup i mbyllur për lëngje', en: 'A sealed body for liquids' },
    body: {
      mk: 'Обликувано тело со контролирани отвори за пристап и приклучоци — без спојници кои со време протекуваат.',
      sq: 'Trup i formësuar me hapje të kontrolluara për qasje dhe lidhje — pa bashkime që me kohë rrjedhin.',
      en: 'A moulded body with controlled openings for access and connections — without seams that leak over time.',
    },
    details: [
      { id: 'shell', label: { mk: 'Бесшевно тело', sq: 'Trup pa bashkime', en: 'Seamless body' }, text: { mk: 'Обликувано во едно за да ја држи содржината.', sq: 'I formësuar në një pjesë për ta mbajtur përmbajtjen.', en: 'Moulded as one to hold its contents.' } },
      { id: 'access', label: { mk: 'Отвор за пристап', sq: 'Hapje qasjeje', en: 'Access opening' }, text: { mk: 'Ревизиони отвори за контрола и одржување.', sq: 'Hapje revizioni për kontroll dhe mirëmbajtje.', en: 'Inspection openings for control and maintenance.' } },
      { id: 'ports', label: { mk: 'Приклучоци', sq: 'Lidhjet', en: 'Connections' }, text: { mk: 'Влезови и излези поставени според инсталацијата.', sq: 'Hyrje dhe dalje të vendosura sipas instalimit.', en: 'Inlets and outlets placed to suit the installation.' } },
    ],
  },
  outcome: {
    title: { mk: 'Што се менува', sq: 'Çfarë ndryshon', en: 'What changes' },
    body: {
      mk: 'Сигурна резерва на вода таму каде што е потребна, и одговорно управувани отпадни води таму каде што нема канализација.',
      sq: 'Rezervë e sigurt uji aty ku nevojitet, dhe ujëra të ndotura të menaxhuara me përgjegjësi aty ku mungon kanalizimi.',
      en: 'A reliable water reserve where it is needed, and responsibly managed wastewater where there is no sewer.',
    },
    points: [
      { mk: 'Резерва на вода за домаќинство или објект', sq: 'Rezervë uji për amvisëri ose objekt', en: 'A water reserve for a home or facility' },
      { mk: 'Индустриско складирање на течности', sq: 'Ruajtje industriale e lëngjeve', en: 'Industrial liquid storage' },
      { mk: 'Одговорно управувани отпадни води', sq: 'Ujëra të ndotura të menaxhuara me përgjegjësi', en: 'Responsibly managed wastewater' },
      { mk: 'Без корозија за разлика од метални резервоари', sq: 'Pa korrozion ndryshe nga rezervuarët metalikë', en: 'No corrosion, unlike metal tanks' },
    ],
  },
  material: {
    title: { mk: 'Армиран полиестер', sq: 'Poliester i armuar', en: 'Reinforced polyester' },
    body: {
      mk: 'Ист материјал, друга задача: тело што трпи постојан притисок и контакт со вода и хемиски средини.',
      sq: 'I njëjti material, detyrë tjetër: një trup që përballon presion të vazhdueshëm dhe kontakt me ujë e mjedise kimike.',
      en: 'The same material, a different job: a body that withstands constant pressure and contact with water and chemical environments.',
    },
    traits: [
      { id: 'corrosion', title: { mk: 'Отпорен на корозија', sq: 'Rezistent ndaj korrozionit', en: 'Corrosion resistant' }, note: { mk: 'Не рѓосува при постојан контакт со вода.', sq: 'Nuk ndryshket në kontakt të vazhdueshëm me ujë.', en: 'Does not rust in constant contact with water.' } },
      { id: 'hygiene', title: { mk: 'Мазна внатрешност', sq: 'Brendësi e lëmuar', en: 'Smooth interior' }, note: { mk: 'Полесна за чистење и контрола.', sq: 'Më e lehtë për pastrim dhe kontroll.', en: 'Easier to clean and inspect.' } },
      { id: 'capacity', title: { mk: 'Различни капацитети', sq: 'Kapacitete të ndryshme', en: 'Various capacities' }, note: { mk: 'Обликот и волуменот се прилагодуваат на потребата.', sq: 'Forma dhe vëllimi përshtaten me nevojën.', en: 'Form and volume adapt to the need.' } },
      { id: 'durable', title: { mk: 'Издржливо тело', sq: 'Trup i qëndrueshëm', en: 'Durable body' }, note: { mk: 'Наменето за подземна и надземна поставеност.', sq: 'I destinuar për vendosje nëntokësore dhe mbitokësore.', en: 'Made for underground and above-ground placement.' } },
    ],
  },
  engineering: {
    title: { mk: 'Пресек низ резервоарот', sq: 'Prerje tërthore e rezervuarit', en: 'Section through the tank' },
    body: {
      mk: 'Слоевите и елементите што држат волумен под притисок.',
      sq: 'Shtresat dhe elementët që mbajnë vëllimin nën presion.',
      en: 'The layers and elements that hold volume under pressure.',
    },
    layers: [
      { id: 'shell', label: { mk: 'Надворешна школка', sq: 'Guaska e jashtme', en: 'Outer shell' }, annotation: { mk: 'Носечкото тело на резервоарот.', sq: 'Trupi mbajtës i rezervuarit.', en: 'The load-bearing body of the tank.' }, measure: '—' },
      { id: 'ribs', label: { mk: 'Прстенести зајакнувања', sq: 'Përforcime unazore', en: 'Ring reinforcements' }, annotation: { mk: 'Го држат обликот под притисок на течноста.', sq: 'Mbajnë formën nën presionin e lëngut.', en: 'Hold the form under liquid pressure.' }, measure: '—' },
      { id: 'manhole', label: { mk: 'Ревизиони отвор', sq: 'Hapje revizioni', en: 'Manhole' }, annotation: { mk: 'Пристап за контрола и чистење.', sq: 'Qasje për kontroll dhe pastrim.', en: 'Access for inspection and cleaning.' }, measure: '—' },
      { id: 'ports', label: { mk: 'Влез и излез', sq: 'Hyrje dhe dalje', en: 'Inlet & outlet' }, annotation: { mk: 'Поврзување со инсталацијата.', sq: 'Lidhja me instalimin.', en: 'Connection to the installation.' }, measure: '—' },
      { id: 'chambers', label: { mk: 'Внатрешни комори', sq: 'Dhoma të brendshme', en: 'Internal chambers' }, annotation: { mk: 'Кај станиците за третман — фази на прочистување.', sq: 'Te stacionet e trajtimit — faza pastrimi.', en: 'In treatment stations — stages of purification.' }, measure: '—' },
    ],
  },
  configurator: {
    title: { mk: 'Опишете го резервоарот', sq: 'Përshkruani rezervuarin', en: 'Describe the tank' },
    body: {
      mk: 'Илустративен избор. Точниот капацитет и приклучоци се дефинираат при консултација.',
      sq: 'Zgjedhje ilustrative. Kapaciteti dhe lidhjet e sakta përcaktohen gjatë konsultimit.',
      en: 'An illustrative selector. Exact capacity and connections are defined during consultation.',
    },
    options: [
      { id: 'orientation', title: { mk: 'Ориентација', sq: 'Orientimi', en: 'Orientation' }, values: [ { id: 'vertical', label: { mk: 'Вертикален', sq: 'Vertikal', en: 'Vertical' } }, { id: 'horizontal', label: { mk: 'Хоризонтален', sq: 'Horizontal', en: 'Horizontal' } } ] },
      { id: 'purpose', title: { mk: 'Намена', sq: 'Qëllimi', en: 'Purpose' }, values: [ { id: 'potable', label: { mk: 'Вода за пиење', sq: 'Ujë i pijshëm', en: 'Potable water' } }, { id: 'rain', label: { mk: 'Дождовница', sq: 'Ujë shiu', en: 'Rainwater' } }, { id: 'waste', label: { mk: 'Отпадни води', sq: 'Ujëra të ndotura', en: 'Wastewater' } } ] },
      { id: 'capacity', title: { mk: 'Волумен', sq: 'Vëllimi', en: 'Volume' }, values: [ { id: 's', label: { mk: 'Мал', sq: 'I vogël', en: 'Small' } }, { id: 'm', label: { mk: 'Среден', sq: 'Mesatar', en: 'Medium' } }, { id: 'l', label: { mk: 'Голем', sq: 'I madh', en: 'Large' } } ] },
      { id: 'install', title: { mk: 'Поставеност', sq: 'Vendosja', en: 'Placement' }, values: [ { id: 'above', label: { mk: 'Надземен', sq: 'Mbitokësor', en: 'Above ground' } }, { id: 'under', label: { mk: 'Подземен', sq: 'Nëntokësor', en: 'Underground' } } ] },
    ],
  },
  products: [
    { id: 'household', placeholder: true, name: { mk: 'Резервоар за домаќинство', sq: 'Rezervuar për amvisëri', en: 'Household tank' }, use: { mk: 'Резерва на вода за куќи и објекти.', sq: 'Rezervë uji për shtëpi dhe objekte.', en: 'A water reserve for homes and buildings.' } },
    { id: 'industrial', placeholder: true, name: { mk: 'Индустриски резервоар', sq: 'Rezervuar industrial', en: 'Industrial tank' }, use: { mk: 'Складирање на течности во индустриски услови.', sq: 'Ruajtje lëngjesh në kushte industriale.', en: 'Liquid storage in industrial settings.' } },
    { id: 'wwtp', placeholder: true, name: { mk: 'Станица за третман на отпадни води', sq: 'Stacion trajtimi ujërash të ndotura', en: 'Wastewater-treatment station' }, use: { mk: 'Прочистување таму каде нема канализација.', sq: 'Pastrim aty ku mungon kanalizimi.', en: 'Purification where there is no sewer.' } },
  ],
  projects: [
    { id: 'municipal', placeholder: true, sector: 'municipal', title: { mk: 'Општински проект (пример)', sq: 'Projekt komunal (shembull)', en: 'Municipal project (example)' }, summary: { mk: 'Место за приказ — се потврдува со реален проект.', sq: 'Vend për shfaqje — konfirmohet me projekt real.', en: 'A display slot — to be confirmed with a real project.' } },
    { id: 'industrial', placeholder: true, sector: 'industrial', title: { mk: 'Индустриска локација (пример)', sq: 'Vendndodhje industriale (shembull)', en: 'Industrial site (example)' }, summary: { mk: 'Илустрација — се заменува со реален проект.', sq: 'Ilustrim — zëvendësohet me projekt real.', en: 'An illustration — to be replaced with a real project.' } },
  ],
};
