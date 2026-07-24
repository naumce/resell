import type { Category } from '../types';

/** Metaphor: warmth and retreat — an enveloping, sculpted interior. */
export const wellness: Category = {
  slug: 'sauni-spa',
  order: 5,
  accent: '#2E8FA0',
  metaphor: 'an enveloping, warm sculpted interior',
  name: { mk: 'Сауни и спа', sq: 'Sauna dhe spa', en: 'Saunas & spa' },
  eyebrow: { mk: 'Сауни, спа-центри и опрема за релакс', sq: 'Sauna, qendra spa dhe pajisje relaksi', en: 'Saunas, spa centres and wellness equipment' },
  headline: { mk: 'Дел од денот што е само ваш.', sq: 'Një pjesë e ditës që është vetëm juaja.', en: 'A part of the day that is only yours.' },
  support: {
    mk: 'Сауни, спа-центри и опрема за релакс — обликувани површини и тела наменети за топлина, вода и одмор.',
    sq: 'Sauna, qendra spa dhe pajisje relaksi — sipërfaqe dhe trupa të formësuar për ngrohtësi, ujë dhe pushim.',
    en: 'Saunas, spa centres and wellness equipment — moulded surfaces and bodies made for warmth, water and rest.',
  },
  primaryCta: 'consult',
  object: {
    title: { mk: 'Простор што те опфаќа', sq: 'Hapësirë që të përqafon', en: 'A space that surrounds you' },
    body: {
      mk: 'Обликувани седишта, површини и тела што создаваат затворено, пријатно опкружување.',
      sq: 'Uljëse, sipërfaqe dhe trupa të formësuar që krijojnë një mjedis të mbyllur dhe të këndshëm.',
      en: 'Moulded seats, surfaces and bodies that create an enclosed, comfortable environment.',
    },
    details: [
      { id: 'form', label: { mk: 'Обликувано тело', sq: 'Trup i formësuar', en: 'Moulded body' }, text: { mk: 'Заоблени површини пријатни на допир.', sq: 'Sipërfaqe të rrumbullakosura të këndshme në prekje.', en: 'Rounded surfaces pleasant to the touch.' } },
      { id: 'water', label: { mk: 'За вода и топлина', sq: 'Për ujë dhe ngrohtësi', en: 'For water & heat' }, text: { mk: 'Материјал наменет за влага и одмор.', sq: 'Material i destinuar për lagështi dhe pushim.', en: 'A material made for moisture and rest.' } },
      { id: 'fit', label: { mk: 'Вклопување', sq: 'Përshtatja', en: 'Fit' }, text: { mk: 'Се проектира за просторот на клиентот.', sq: 'Projektohet për hapësirën e klientit.', en: 'Designed for the client’s space.' } },
    ],
  },
  outcome: {
    title: { mk: 'Што се менува', sq: 'Çfarë ndryshon', en: 'What changes' },
    body: {
      mk: 'Дом, хотел или центар добива простор за одмор што луѓето го бараат и му се враќаат.',
      sq: 'Një shtëpi, hotel ose qendër fiton një hapësirë pushimi që njerëzit e kërkojnë dhe i kthehen.',
      en: 'A home, hotel or centre gains a space for rest that people seek out and return to.',
    },
    points: [
      { mk: 'Спа-содржина за хотели и центри', sq: 'Përmbajtje spa për hotele dhe qendra', en: 'A spa amenity for hotels and centres' },
      { mk: 'Приватна релакс-зона во дом', sq: 'Zonë relaksi private në shtëpi', en: 'A private wellness zone at home' },
      { mk: 'Обликувани површини лесни за одржување', sq: 'Sipërfaqe të formësuara të lehta për mirëmbajtje', en: 'Moulded surfaces that are easy to maintain' },
    ],
  },
  material: {
    title: { mk: 'Армиран полиестер', sq: 'Poliester i armuar', en: 'Reinforced polyester' },
    body: {
      mk: 'Мазни, непорозни површини што поднесуваат влага и топлина и се одржуваат лесно.',
      sq: 'Sipërfaqe të lëmuara, joporoze që përballojnë lagështinë dhe ngrohtësinë dhe mirëmbahen lehtë.',
      en: 'Smooth, non-porous surfaces that tolerate moisture and heat and are easy to maintain.',
    },
    traits: [
      { id: 'moisture', title: { mk: 'Отпорен на влага', sq: 'Rezistent ndaj lagështisë', en: 'Moisture resistant' }, note: { mk: 'Наменет за средини со вода и пареа.', sq: 'I destinuar për mjedise me ujë dhe avull.', en: 'Made for environments with water and steam.' } },
      { id: 'hygiene', title: { mk: 'Хигиенска површина', sq: 'Sipërfaqe higjienike', en: 'Hygienic surface' }, note: { mk: 'Мазна и лесна за чистење.', sq: 'E lëmuar dhe e lehtë për pastrim.', en: 'Smooth and easy to clean.' } },
      { id: 'form', title: { mk: 'Ергономски форми', sq: 'Forma ergonomike', en: 'Ergonomic forms' }, note: { mk: 'Обликот се прилагодува на телото.', sq: 'Forma përshtatet me trupin.', en: 'The form adapts to the body.' } },
    ],
  },
  products: [
    { id: 'sauna', placeholder: true, name: { mk: 'Сауна', sq: 'Saunë', en: 'Sauna' }, use: { mk: 'За домови, хотели и центри за релакс.', sq: 'Për shtëpi, hotele dhe qendra relaksi.', en: 'For homes, hotels and wellness centres.' } },
    { id: 'spa', placeholder: true, name: { mk: 'Спа-опрема', sq: 'Pajisje spa', en: 'Spa equipment' }, use: { mk: 'Тела и површини за спа-центри.', sq: 'Trupa dhe sipërfaqe për qendra spa.', en: 'Bodies and surfaces for spa centres.' } },
  ],
  projects: [
    { id: 'hospitality', placeholder: true, sector: 'hospitality', title: { mk: 'Хотелски спа (пример)', sq: 'Spa hoteli (shembull)', en: 'Hotel spa (example)' }, summary: { mk: 'Место за приказ — се потврдува со реален проект.', sq: 'Vend për shfaqje — konfirmohet me projekt real.', en: 'A display slot — to be confirmed with a real project.' } },
    { id: 'residential', placeholder: true, sector: 'residential', title: { mk: 'Приватна сауна (пример)', sq: 'Saunë private (shembull)', en: 'Private sauna (example)' }, summary: { mk: 'Илустрација — се заменува со реален проект.', sq: 'Ilustrim — zëvendësohet me projekt real.', en: 'An illustration — to be replaced with a real project.' } },
  ],
};
