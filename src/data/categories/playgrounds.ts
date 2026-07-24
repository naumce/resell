import type { Category } from '../types';

/** Metaphor: movement and safe play — slides, curves, motion. */
export const playgrounds: Category = {
  slug: 'igralista',
  order: 4,
  accent: '#3AA0A6',
  metaphor: 'movement along a curved slide, safe play',
  name: { mk: 'Игралишта и аквапаркови', sq: 'Kënde lojërash dhe akuaparqe', en: 'Playgrounds & water parks' },
  eyebrow: { mk: 'Опрема за игра и водени тобогани', sq: 'Pajisje lojërash dhe rrëshqitëse uji', en: 'Play equipment and water slides' },
  headline: { mk: 'Празен простор станува место за игра.', sq: 'Hapësira e zbrazët bëhet vend loje.', en: 'An empty space becomes a place to play.' },
  support: {
    mk: 'Конструкции за детски игралишта, водени тобогани и опрема за аквапаркови — обликувани криви и површини наменети за движење.',
    sq: 'Konstruksione për kënde lojërash, rrëshqitëse uji dhe pajisje akuaparqesh — kthesa dhe sipërfaqe të formësuara për lëvizje.',
    en: 'Structures for playgrounds, water slides and water-park equipment — moulded curves and surfaces made for movement.',
  },
  primaryCta: 'consult',
  object: {
    title: { mk: 'Криви создадени за движење', sq: 'Kthesa të krijuara për lëvizje', en: 'Curves made for movement' },
    body: {
      mk: 'Тобоганите и елементите се обликуваат како непрекинати површини — без остри спојници по патеката.',
      sq: 'Rrëshqitëset dhe elementët formësohen si sipërfaqe të vazhdueshme — pa bashkime të mprehta gjatë rrugës.',
      en: 'Slides and elements are moulded as continuous surfaces — no sharp seams along the path.',
    },
    details: [
      { id: 'slide', label: { mk: 'Тобоган', sq: 'Rrëshqitësja', en: 'Slide' }, text: { mk: 'Мазна крива што го води движењето.', sq: 'Kthesë e lëmuar që udhëheq lëvizjen.', en: 'A smooth curve that guides movement.' } },
      { id: 'surface', label: { mk: 'Површина', sq: 'Sipërfaqja', en: 'Surface' }, text: { mk: 'Заоблени рабови без остри делови.', sq: 'Buzë të rrumbullakosura pa pjesë të mprehta.', en: 'Rounded edges with no sharp parts.' } },
      { id: 'structure', label: { mk: 'Конструкција', sq: 'Konstruksioni', en: 'Structure' }, text: { mk: 'Носечки елементи за стабилно поставување.', sq: 'Elementë mbajtës për vendosje të qëndrueshme.', en: 'Load-bearing elements for stable placement.' } },
    ],
  },
  outcome: {
    title: { mk: 'Што се менува', sq: 'Çfarë ndryshon', en: 'What changes' },
    body: {
      mk: 'Двор, парк или хотел добива содржина што ги задржува семејствата подолго.',
      sq: 'Një oborr, park ose hotel fiton përmbajtje që i mban familjet më gjatë.',
      en: 'A yard, park or hotel gains an attraction that keeps families longer.',
    },
    points: [
      { mk: 'Игралишта за паркови и училишта', sq: 'Kënde lojërash për parqe dhe shkolla', en: 'Playgrounds for parks and schools' },
      { mk: 'Водени тобогани за аквапаркови', sq: 'Rrëshqitëse uji për akuaparqe', en: 'Water slides for water parks' },
      { mk: 'Заоблени, безбедни површини', sq: 'Sipërfaqe të rrumbullakosura, të sigurta', en: 'Rounded, safe surfaces' },
    ],
  },
  material: {
    title: { mk: 'Армиран полиестер', sq: 'Poliester i armuar', en: 'Reinforced polyester' },
    body: {
      mk: 'Мазни, заоблени површини кои се обликуваат во форми пријатни и безбедни за игра, отпорни на надворешни услови.',
      sq: 'Sipërfaqe të lëmuara e të rrumbullakosura që formësohen në forma të këndshme dhe të sigurta për lojë, rezistente ndaj kushteve të jashtme.',
      en: 'Smooth, rounded surfaces moulded into forms that are pleasant and safe for play, resistant to outdoor conditions.',
    },
    traits: [
      { id: 'smooth', title: { mk: 'Мазни површини', sq: 'Sipërfaqe të lëmuara', en: 'Smooth surfaces' }, note: { mk: 'Без остри рабови на патеката.', sq: 'Pa buzë të mprehta gjatë rrugës.', en: 'No sharp edges along the path.' } },
      { id: 'weather', title: { mk: 'За надворешни услови', sq: 'Për kushte të jashtme', en: 'For outdoor use' }, note: { mk: 'Наменето за постојано изложување надвор.', sq: 'I destinuar për ekspozim të vazhdueshëm jashtë.', en: 'Made for continuous outdoor exposure.' } },
      { id: 'color', title: { mk: 'Живи бои', sq: 'Ngjyra të gjalla', en: 'Vivid colours' }, note: { mk: 'Бојата се внесува во површинскиот слој.', sq: 'Ngjyra futet në shtresën sipërfaqësore.', en: 'Colour is set into the surface layer.' } },
    ],
  },
  products: [
    { id: 'slide', placeholder: true, name: { mk: 'Воден тобоган', sq: 'Rrëshqitëse uji', en: 'Water slide' }, use: { mk: 'За аквапаркови и хотелски базени.', sq: 'Për akuaparqe dhe pishina hotelesh.', en: 'For water parks and hotel pools.' } },
    { id: 'playset', placeholder: true, name: { mk: 'Детско игралиште', sq: 'Kënd lojërash', en: 'Playground set' }, use: { mk: 'Комбинирани елементи за игра.', sq: 'Elementë të kombinuar loje.', en: 'Combined play elements.' } },
    { id: 'features', placeholder: true, name: { mk: 'Водени елементи за игра', sq: 'Elementë uji për lojë', en: 'Water-play features' }, use: { mk: 'Помали водени атракции за деца.', sq: 'Atraksione të vogla uji për fëmijë.', en: 'Smaller water attractions for children.' } },
  ],
  projects: [
    { id: 'tourism', placeholder: true, sector: 'tourism', title: { mk: 'Аквапарк (пример)', sq: 'Akuapark (shembull)', en: 'Water park (example)' }, summary: { mk: 'Место за приказ — се потврдува со реален проект.', sq: 'Vend për shfaqje — konfirmohet me projekt real.', en: 'A display slot — to be confirmed with a real project.' } },
    { id: 'municipal', placeholder: true, sector: 'municipal', title: { mk: 'Парк во град (пример)', sq: 'Park në qytet (shembull)', en: 'Town park (example)' }, summary: { mk: 'Илустрација — се заменува со реален проект.', sq: 'Ilustrim — zëvendësohet me projekt real.', en: 'An illustration — to be replaced with a real project.' } },
  ],
};
