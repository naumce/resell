import type { Category } from '../types';

/**
 * FLAGSHIP category — fully art-directed reference implementation.
 * Core visual metaphor: water settling into a sculpted, monolithic shell.
 * Content rules: no fabricated dimensions, capacities, prices, or certifications.
 */
export const pools: Category = {
  slug: 'baseni',
  order: 1,
  accent: '#1E9BA6',
  metaphor: 'water flow settling into a monolithic sculpted shell',
  name: { mk: 'Базени', sq: 'Pishina', en: 'Swimming Pools' },
  eyebrow: {
    mk: 'Полиестерски базени по мерка',
    sq: 'Pishina poliestër me porosi',
    en: 'Custom reinforced-polyester pools',
  },
  headline: {
    mk: 'Дворот станува дестинација.',
    sq: 'Prona juaj bëhet destinacion.',
    en: 'Your property becomes a destination.',
  },
  support: {
    mk: 'Армирано-полиестерски базени, обликувани, зајакнати и завршени во нашата работилница во Струга — по мерка на вашиот простор.',
    sq: 'Pishina prej poliesteri të armuar, të formësuara, të përforcuara dhe të përfunduara në punishten tonë në Strugë — sipas hapësirës suaj.',
    en: 'Reinforced-polyester pools — moulded, reinforced and finished in our Struga workshop, built to the shape of your space.',
  },
  primaryCta: 'consult',
  object: {
    title: {
      mk: 'Базенот како обликуван објект',
      sq: 'Pishina si objekt i formësuar',
      en: 'The pool as a moulded object',
    },
    body: {
      mk: 'Едно леано тело, без надолжни спојници. Формата, работ, скалите и внатрешните површини се проектираат како целина.',
      sq: 'Një trup i vetëm i derdhur, pa bashkime gjatësore. Forma, buza, shkallët dhe sipërfaqet e brendshme projektohen si një tërësi.',
      en: 'A single moulded body with no lengthwise seams. Form, rim, steps and inner surfaces are designed as one piece.',
    },
    details: [
      {
        id: 'shell',
        label: { mk: 'Монолитна школка', sq: 'Guaskë monolite', en: 'Monolithic shell' },
        text: {
          mk: 'Леана како едно тело — нема надолжни спојници што протекуваат.',
          sq: 'E derdhur si një trup — pa bashkime gjatësore që rrjedhin.',
          en: 'Cast as one body — no lengthwise seams that can leak.',
        },
      },
      {
        id: 'finish',
        label: { mk: 'Површина', sq: 'Sipërfaqe', en: 'Surface' },
        text: {
          mk: 'Мазна гел-површина, пријатна на допир и лесна за одржување.',
          sq: 'Sipërfaqe e lëmuar me xhel, e këndshme në prekje dhe e lehtë për mirëmbajtje.',
          en: 'A smooth gel-coat surface, pleasant to the touch and easy to maintain.',
        },
      },
      {
        id: 'edge',
        label: { mk: 'Раб и премин', sq: 'Buzë dhe kalim', en: 'Rim & transition' },
        text: {
          mk: 'Работ, скалите и седиштата се обликуваат според вашиот дизајн.',
          sq: 'Buza, shkallët dhe uljëset formësohen sipas dizajnit tuaj.',
          en: 'Rim, steps and benches are moulded to your design.',
        },
      },
    ],
  },
  outcome: {
    title: { mk: 'Што се менува', sq: 'Çfarë ndryshon', en: 'What changes' },
    body: {
      mk: 'Не купувате базен — добивате место каде дворот, хотелот или викендицата стануваат причина луѓето да останат.',
      sq: 'Nuk blini një pishinë — fitoni një vend ku prona, hoteli ose shtëpia e pushimit bëhet arsyeja që njerëzit të qëndrojnë.',
      en: 'You are not buying a pool — you gain a place that turns a home, hotel or retreat into a reason to stay.',
    },
    points: [
      { mk: 'Приватен двор што работи како мал ресорт', sq: 'Oborr privat që funksionon si një resort i vogël', en: 'A private garden that works like a small resort' },
      { mk: 'Помалку одржување отколку кај бетонски базени', sq: 'Më pak mirëmbajtje se pishinat prej betoni', en: 'Less upkeep than concrete pools' },
      { mk: 'Форма и длабочина скроени за вашиот простор', sq: 'Formë dhe thellësi të përshtatura hapësirës suaj', en: 'Shape and depth tailored to your space' },
      { mk: 'Брза монтажа — школката се поставува како едно тело', sq: 'Montim i shpejtë — guaska vendoset si një trup i vetëm', en: 'Fast installation — the shell is set as one body' },
    ],
  },
  material: {
    title: { mk: 'Армиран полиестер', sq: 'Poliester i armuar', en: 'Reinforced polyester' },
    body: {
      mk: 'Материјалот на секое тело: слоеви стакло-влакна во полиестерска смола, обликувани во калап и завршени со гел-слој.',
      sq: 'Materiali i çdo trupi: shtresa fije qelqi në rrëshirë poliesteri, të formësuara në kallëp dhe të përfunduara me shtresë xheli.',
      en: 'The material of every body: layers of glass fibre in polyester resin, moulded in a form and finished with a gel coat.',
    },
    traits: [
      {
        id: 'corrosion',
        title: { mk: 'Отпорен на корозија', sq: 'Rezistent ndaj korrozionit', en: 'Corrosion resistant' },
        note: {
          mk: 'Не рѓосува и не реагира со вода и влага како металот.',
          sq: 'Nuk ndryshket dhe nuk reagon me ujin dhe lagështinë si metali.',
          en: 'Does not rust or react with water and moisture the way metal does.',
        },
      },
      {
        id: 'maintenance',
        title: { mk: 'Лесно одржување', sq: 'Mirëmbajtje e lehtë', en: 'Easy maintenance' },
        note: {
          mk: 'Мазната површина ги отежнува наслагите и се чисти едноставно.',
          sq: 'Sipërfaqja e lëmuar e vështirëson grumbullimin dhe pastrohet lehtë.',
          en: 'The smooth surface resists deposits and cleans easily.',
        },
      },
      {
        id: 'form',
        title: { mk: 'Слободна форма', sq: 'Formë e lirë', en: 'Free form' },
        note: {
          mk: 'Материјалот се обликува во речиси секаква форма и длабочина.',
          sq: 'Materiali formësohet në pothuajse çdo formë dhe thellësi.',
          en: 'The material can be shaped into almost any form and depth.',
        },
      },
      {
        id: 'durable',
        title: { mk: 'Издржлив во тешки услови', sq: 'I qëndrueshëm në kushte të vështira', en: 'Durable in demanding conditions' },
        note: {
          mk: 'Наменет за постојан контакт со вода и надворешни услови.',
          sq: 'I destinuar për kontakt të vazhdueshëm me ujë dhe kushte të jashtme.',
          en: 'Made for constant contact with water and outdoor conditions.',
        },
      },
    ],
  },
  engineering: {
    title: { mk: 'Пресек низ базенот', sq: 'Prerje tërthore e pishinës', en: 'Section through the pool' },
    body: {
      mk: 'Од надворешна школка до готова водена површина — слоевите што го држат обликот.',
      sq: 'Nga guaska e jashtme te sipërfaqja e gatshme e ujit — shtresat që mbajnë formën.',
      en: 'From outer shell to finished water surface — the layers that hold the form.',
    },
    layers: [
      { id: 'gelcoat', label: { mk: 'Гел-слој', sq: 'Shtresa e xhelit', en: 'Gel coat' }, annotation: { mk: 'Завршна површина во контакт со водата.', sq: 'Sipërfaqja përfundimtare në kontakt me ujin.', en: 'Finished surface in contact with the water.' }, measure: '—' },
      { id: 'laminate', label: { mk: 'Стакло-полиестерски ламинат', sq: 'Laminat qelq-poliester', en: 'Glass-polyester laminate' }, annotation: { mk: 'Носечки слоеви што ја даваат цврстината.', sq: 'Shtresat mbajtëse që japin qëndrueshmërinë.', en: 'Load-bearing layers that provide strength.' }, measure: '—' },
      { id: 'ribs', label: { mk: 'Ребра за зајакнување', sq: 'Brinjë përforcimi', en: 'Reinforcing ribs' }, annotation: { mk: 'Го држат обликот при полнење и празнење.', sq: 'Mbajnë formën gjatë mbushjes dhe zbrazjes.', en: 'Hold the form during filling and draining.' }, measure: '—' },
      { id: 'steps', label: { mk: 'Интегрирани скали и седишта', sq: 'Shkallë dhe uljëse të integruara', en: 'Integrated steps & benches' }, annotation: { mk: 'Обликувани во телото, не додадени.', sq: 'Të formësuara në trup, jo të shtuara.', en: 'Moulded into the body, not added on.' }, measure: '—' },
      { id: 'plumbing', label: { mk: 'Приклучоци и филтрација', sq: 'Lidhjet dhe filtrimi', en: 'Fittings & filtration' }, annotation: { mk: 'Влез, излез и поврзување со системот за прочистување.', sq: 'Hyrja, dalja dhe lidhja me sistemin e pastrimit.', en: 'Inlet, outlet and connection to the filtration system.' }, measure: '—' },
    ],
  },
  configurator: {
    title: { mk: 'Замислете го вашиот базен', sq: 'Imagjinoni pishinën tuaj', en: 'Imagine your pool' },
    body: {
      mk: 'Илустративен избор за да ја опишете идејата. Финалните димензии и опции се потврдуваат при консултација.',
      sq: 'Zgjedhje ilustrative për të përshkruar idenë. Përmasat dhe opsionet përfundimtare konfirmohen gjatë konsultimit.',
      en: 'An illustrative selector to describe your idea. Final dimensions and options are confirmed during consultation.',
    },
    options: [
      {
        id: 'shape',
        title: { mk: 'Форма', sq: 'Forma', en: 'Shape' },
        values: [
          { id: 'rect', label: { mk: 'Правоаголна', sq: 'Drejtkëndëshe', en: 'Rectangular' } },
          { id: 'free', label: { mk: 'Слободна форма', sq: 'Formë e lirë', en: 'Free form' } },
          { id: 'roman', label: { mk: 'Со римски влез', sq: 'Me hyrje romake', en: 'Roman entry' } },
        ],
      },
      {
        id: 'size',
        title: { mk: 'Големина', sq: 'Madhësia', en: 'Size' },
        values: [
          { id: 's', label: { mk: 'Мала', sq: 'E vogël', en: 'Small' } },
          { id: 'm', label: { mk: 'Средна', sq: 'Mesatare', en: 'Medium' } },
          { id: 'l', label: { mk: 'Голема', sq: 'E madhe', en: 'Large' } },
        ],
      },
      {
        id: 'color',
        title: { mk: 'Боја на површина', sq: 'Ngjyra e sipërfaqes', en: 'Surface colour' },
        values: [
          { id: 'lightblue', label: { mk: 'Светло сина', sq: 'Blu e çelët', en: 'Light blue' } },
          { id: 'turquoise', label: { mk: 'Тиркизна', sq: 'Bruz', en: 'Turquoise' } },
          { id: 'graphite', label: { mk: 'Темно сива', sq: 'Gri e errët', en: 'Graphite' } },
          { id: 'sand', label: { mk: 'Песочна', sq: 'Rërë', en: 'Sand' } },
        ],
      },
      {
        id: 'entry',
        title: { mk: 'Влез', sq: 'Hyrja', en: 'Entry' },
        values: [
          { id: 'steps', label: { mk: 'Скали', sq: 'Shkallë', en: 'Steps' } },
          { id: 'beach', label: { mk: 'Плажен влез', sq: 'Hyrje plazhi', en: 'Beach entry' } },
          { id: 'bench', label: { mk: 'Скали + седиште', sq: 'Shkallë + uljëse', en: 'Steps + bench' } },
        ],
      },
      {
        id: 'install',
        title: { mk: 'Монтажа', sq: 'Montimi', en: 'Installation' },
        values: [
          { id: 'inground', label: { mk: 'Вкопан', sq: 'I gropuar', en: 'In-ground' } },
          { id: 'partial', label: { mk: 'Делумно вкопан', sq: 'Pjesërisht i gropuar', en: 'Partially in-ground' } },
          { id: 'above', label: { mk: 'Надземен', sq: 'Mbitokësor', en: 'Above ground' } },
        ],
      },
    ],
  },
  products: [
    { id: 'family', placeholder: true, name: { mk: 'Семеен базен (по мерка)', sq: 'Pishinë familjare (me porosi)', en: 'Family pool (custom)' }, use: { mk: 'За приватни дворови и викендици.', sq: 'Për oborre private dhe shtëpi pushimi.', en: 'For private gardens and retreats.' } },
    { id: 'lap', placeholder: true, name: { mk: 'Базен за пливање', sq: 'Pishinë notimi', en: 'Lap pool' }, use: { mk: 'Издолжена форма за пливање должини.', sq: 'Formë e zgjatur për not në gjatësi.', en: 'An elongated form for swimming lengths.' } },
    { id: 'plunge', placeholder: true, name: { mk: 'Мини базен / плунџ', sq: 'Pishinë mini / plunge', en: 'Mini / plunge pool' }, use: { mk: 'Компактен базен за помали простори и тераси.', sq: 'Pishinë kompakte për hapësira dhe tarraca të vogla.', en: 'A compact pool for small spaces and terraces.' } },
  ],
  projects: [
    { id: 'residential', placeholder: true, sector: 'residential', title: { mk: 'Приватен двор (пример)', sq: 'Oborr privat (shembull)', en: 'Private garden (example)' }, summary: { mk: 'Место за приказ — вистинскиот проект и локација се потврдуваат.', sq: 'Vend për shfaqje — projekti dhe vendndodhja reale konfirmohen.', en: 'A display slot — the real project and location to be confirmed.' } },
    { id: 'hospitality', placeholder: true, sector: 'hospitality', title: { mk: 'Хотелски базен (пример)', sq: 'Pishinë hoteli (shembull)', en: 'Hotel pool (example)' }, summary: { mk: 'Илустрација на хотелски проект — се заменува со реален.', sq: 'Ilustrim i një projekti hoteli — zëvendësohet me një real.', en: 'An illustration of a hotel project — to be replaced with a real one.' } },
  ],
};
