import type { Category } from '../types';

/** Metaphor: choreographed water, light and sound in a public space. */
export const fountains: Category = {
  slug: 'fontani',
  order: 2,
  accent: '#2596BE',
  metaphor: 'choreographed jets of water catching light',
  name: { mk: 'Фонтани', sq: 'Shatërvanë', en: 'Fountains' },
  eyebrow: { mk: 'Јавни, анимирани и музички фонтани', sq: 'Shatërvanë publikë, të animuar dhe muzikorë', en: 'Public, animated and musical fountains' },
  headline: { mk: 'Плоштадот добива средиште.', sq: 'Sheshi fiton një qendër.', en: 'A public space gains a centre.' },
  support: {
    mk: 'Проектираме и изведуваме јавни, анимирани и музички фонтани — вода, светло и движење како точка на собирање.',
    sq: 'Projektojmë dhe realizojmë shatërvanë publikë, të animuar dhe muzikorë — ujë, dritë dhe lëvizje si pikë takimi.',
    en: 'We design and build public, animated and musical fountains — water, light and motion as a gathering point.',
  },
  primaryCta: 'discuss',
  object: {
    title: { mk: 'Фонтаната како сцена', sq: 'Shatërvani si skenë', en: 'The fountain as a stage' },
    body: {
      mk: 'Тело, млазници и осветлување што работат заедно за да создадат движење и ритам.',
      sq: 'Trup, spërkatëse dhe ndriçim që punojnë së bashku për të krijuar lëvizje dhe ritëm.',
      en: 'A body, nozzles and lighting that work together to create movement and rhythm.',
    },
    details: [
      { id: 'basin', label: { mk: 'Тело / базен', sq: 'Trupi / pellgu', en: 'Basin' }, text: { mk: 'Обликувано полиестерско тело што ја држи водата.', sq: 'Trup poliesteri i formësuar që mban ujin.', en: 'A moulded polyester body that holds the water.' } },
      { id: 'jets', label: { mk: 'Млазници', sq: 'Spërkatëset', en: 'Jets' }, text: { mk: 'Распоред што ја обликува водената игра.', sq: 'Rregullim që formëson lojën e ujit.', en: 'A layout that shapes the water display.' } },
      { id: 'light', label: { mk: 'Светло', sq: 'Drita', en: 'Light' }, text: { mk: 'Осветлување за вечерна анимација.', sq: 'Ndriçim për animacion në mbrëmje.', en: 'Lighting for evening animation.' } },
    ],
  },
  outcome: {
    title: { mk: 'Што се менува', sq: 'Çfarë ndryshon', en: 'What changes' },
    body: {
      mk: 'Празен простор станува место каде луѓето застануваат, се среќаваат и се враќаат.',
      sq: 'Një hapësirë e zbrazët bëhet vend ku njerëzit ndalen, takohen dhe kthehen.',
      en: 'An empty space becomes a place where people stop, meet and return.',
    },
    points: [
      { mk: 'Средишна точка за плоштад или парк', sq: 'Pikë qendrore për shesh ose park', en: 'A centrepiece for a square or park' },
      { mk: 'Анимација со вода, светло и музика', sq: 'Animacion me ujë, dritë dhe muzikë', en: 'Animation with water, light and music' },
      { mk: 'Атракција за градови и хотели', sq: 'Atraksion për qytete dhe hotele', en: 'An attraction for towns and hotels' },
    ],
  },
  material: {
    title: { mk: 'Армиран полиестер', sq: 'Poliester i armuar', en: 'Reinforced polyester' },
    body: {
      mk: 'Телото на фонтаната се обликува во форми што бетонот тешко ги постигнува, со мазна површина отпорна на вода.',
      sq: 'Trupi i shatërvanit formësohet në forma që betoni vështirë i arrin, me sipërfaqe të lëmuar rezistente ndaj ujit.',
      en: 'The fountain body is moulded into shapes concrete struggles to achieve, with a smooth water-resistant surface.',
    },
    traits: [
      { id: 'form', title: { mk: 'Слободни форми', sq: 'Forma të lira', en: 'Free forms' }, note: { mk: 'Обликот се проектира според просторот.', sq: 'Forma projektohet sipas hapësirës.', en: 'The form is designed to suit the space.' } },
      { id: 'water', title: { mk: 'Отпорен на вода', sq: 'Rezistent ndaj ujit', en: 'Water resistant' }, note: { mk: 'Наменет за постојан контакт со вода.', sq: 'I destinuar për kontakt të vazhdueshëm me ujë.', en: 'Made for constant contact with water.' } },
      { id: 'maintenance', title: { mk: 'Лесно одржување', sq: 'Mirëmbajtje e lehtë', en: 'Easy maintenance' }, note: { mk: 'Мазната површина се чисти едноставно.', sq: 'Sipërfaqja e lëmuar pastrohet lehtë.', en: 'The smooth surface cleans easily.' } },
    ],
  },
  products: [
    { id: 'public', placeholder: true, name: { mk: 'Јавна фонтана', sq: 'Shatërvan publik', en: 'Public fountain' }, use: { mk: 'За плоштади, паркови и градски средини.', sq: 'Për sheshe, parqe dhe mjedise urbane.', en: 'For squares, parks and urban settings.' } },
    { id: 'musical', placeholder: true, name: { mk: 'Музичка фонтана', sq: 'Shatërvan muzikor', en: 'Musical fountain' }, use: { mk: 'Вода синхронизирана со светло и музика.', sq: 'Ujë i sinkronizuar me dritë dhe muzikë.', en: 'Water synchronised with light and music.' } },
    { id: 'decorative', placeholder: true, name: { mk: 'Декоративна фонтана', sq: 'Shatërvan dekorativ', en: 'Decorative fountain' }, use: { mk: 'За хотели, дворови и влезови.', sq: 'Për hotele, oborre dhe hyrje.', en: 'For hotels, courtyards and entrances.' } },
  ],
  projects: [
    { id: 'municipal', placeholder: true, sector: 'municipal', title: { mk: 'Градски плоштад (пример)', sq: 'Shesh qyteti (shembull)', en: 'Town square (example)' }, summary: { mk: 'Место за приказ — се потврдува со реален проект.', sq: 'Vend për shfaqje — konfirmohet me projekt real.', en: 'A display slot — to be confirmed with a real project.' } },
    { id: 'hospitality', placeholder: true, sector: 'hospitality', title: { mk: 'Хотелски влез (пример)', sq: 'Hyrje hoteli (shembull)', en: 'Hotel entrance (example)' }, summary: { mk: 'Илустрација — се заменува со реален проект.', sq: 'Ilustrim — zëvendësohet me projekt real.', en: 'An illustration — to be replaced with a real project.' } },
  ],
};
