import type { Category } from '../types';

/** Metaphor: buoyancy and movement on water. */
export const marine: Category = {
  slug: 'plovila',
  order: 6,
  accent: '#2278A6',
  metaphor: 'buoyancy and movement across water',
  name: { mk: 'Пловила и пристаништа', sq: 'Anije dhe pontone', en: 'Boats & docks' },
  eyebrow: { mk: 'Мали пловила и пловечки пристаништа', sq: 'Anije të vogla dhe pontone lundruese', en: 'Small boats and floating docks' },
  headline: { mk: 'Излез на вода.', sq: 'Dalje në ujë.', en: 'A way onto the water.' },
  support: {
    mk: 'Мали пластични пловила и пловечки пристаништа — тела обликувани за пловење и постојан контакт со вода.',
    sq: 'Anije të vogla plastike dhe pontone lundruese — trupa të formësuar për lundrim dhe kontakt të vazhdueshëm me ujë.',
    en: 'Small plastic boats and floating docks — bodies moulded for buoyancy and constant contact with water.',
  },
  primaryCta: 'quote',
  object: {
    title: { mk: 'Тело за вода', sq: 'Trup për ujë', en: 'A body for water' },
    body: {
      mk: 'Обликувани трупови и платформи што пловат стабилно и трпат постојана изложеност на вода.',
      sq: 'Trupa dhe platforma të formësuara që lundrojnë në mënyrë të qëndrueshme dhe përballojnë ekspozim të vazhdueshëm ndaj ujit.',
      en: 'Moulded hulls and platforms that float stably and withstand constant exposure to water.',
    },
    details: [
      { id: 'hull', label: { mk: 'Труп', sq: 'Trupi', en: 'Hull' }, text: { mk: 'Обликуван за стабилно пловење.', sq: 'I formësuar për lundrim të qëndrueshëm.', en: 'Shaped for stable buoyancy.' } },
      { id: 'deck', label: { mk: 'Платформа', sq: 'Platforma', en: 'Deck' }, text: { mk: 'Површина за газење и врзување.', sq: 'Sipërfaqe për këmbë dhe lidhje.', en: 'A surface to stand and moor on.' } },
      { id: 'water', label: { mk: 'Постојан контакт со вода', sq: 'Kontakt i vazhdueshëm me ujë', en: 'Constant water contact' }, text: { mk: 'Материјал што не рѓосува.', sq: 'Material që nuk ndryshket.', en: 'A material that does not rust.' } },
    ],
  },
  outcome: {
    title: { mk: 'Што се менува', sq: 'Çfarë ndryshon', en: 'What changes' },
    body: {
      mk: 'Езеро или крајбрежје станува достапно — со мало пловило или стабилно пристаниште.',
      sq: 'Një liqen ose bregdet bëhet i qasshëm — me një anije të vogël ose një ponton të qëndrueshëm.',
      en: 'A lake or shoreline becomes accessible — with a small boat or a stable dock.',
    },
    points: [
      { mk: 'Мали пловила за езера и крајбрежје', sq: 'Anije të vogla për liqene dhe bregdet', en: 'Small boats for lakes and shores' },
      { mk: 'Пловечки пристаништа и платформи', sq: 'Pontone lundruese dhe platforma', en: 'Floating docks and platforms' },
      { mk: 'Тела што не рѓосуваат во вода', sq: 'Trupa që nuk ndryshken në ujë', en: 'Bodies that do not rust in water' },
    ],
  },
  material: {
    title: { mk: 'Армиран полиестер', sq: 'Poliester i armuar', en: 'Reinforced polyester' },
    body: {
      mk: 'Лесно, издржливо тело што плови и поднесува постојан контакт со вода без корозија.',
      sq: 'Trup i lehtë dhe i qëndrueshëm që lundron dhe përballon kontakt të vazhdueshëm me ujë pa korrozion.',
      en: 'A light, durable body that floats and withstands constant water contact without corrosion.',
    },
    traits: [
      { id: 'corrosion', title: { mk: 'Без корозија', sq: 'Pa korrozion', en: 'No corrosion' }, note: { mk: 'Издржува вода и влага без рѓа.', sq: 'Përballon ujin dhe lagështinë pa ndryshk.', en: 'Withstands water and moisture without rust.' } },
      { id: 'light', title: { mk: 'Лесно тело', sq: 'Trup i lehtë', en: 'Light body' }, note: { mk: 'Полесно ракување и транспорт.', sq: 'Trajtim dhe transport më i lehtë.', en: 'Easier handling and transport.' } },
      { id: 'form', title: { mk: 'Обликувано за вода', sq: 'I formësuar për ujë', en: 'Shaped for water' }, note: { mk: 'Формата се проектира за стабилност.', sq: 'Forma projektohet për qëndrueshmëri.', en: 'The form is designed for stability.' } },
    ],
  },
  products: [
    { id: 'boat', placeholder: true, name: { mk: 'Мало пловило', sq: 'Anije e vogël', en: 'Small boat' }, use: { mk: 'За езера, реки и крајбрежје.', sq: 'Për liqene, lumenj dhe bregdet.', en: 'For lakes, rivers and shores.' } },
    { id: 'dock', placeholder: true, name: { mk: 'Пловечко пристаниште', sq: 'Ponton lundrues', en: 'Floating dock' }, use: { mk: 'Стабилна платформа на вода.', sq: 'Platformë e qëndrueshme mbi ujë.', en: 'A stable platform on the water.' } },
  ],
  projects: [
    { id: 'tourism', placeholder: true, sector: 'tourism', title: { mk: 'Езерски туризам (пример)', sq: 'Turizëm liqenor (shembull)', en: 'Lake tourism (example)' }, summary: { mk: 'Место за приказ — се потврдува со реален проект.', sq: 'Vend për shfaqje — konfirmohet me projekt real.', en: 'A display slot — to be confirmed with a real project.' } },
    { id: 'custom', placeholder: true, sector: 'custom', title: { mk: 'Изработка по нарачка (пример)', sq: 'Punim me porosi (shembull)', en: 'Custom build (example)' }, summary: { mk: 'Илустрација — се заменува со реален проект.', sq: 'Ilustrim — zëvendësohet me projekt real.', en: 'An illustration — to be replaced with a real project.' } },
  ],
};
