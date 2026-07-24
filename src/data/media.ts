/**
 * Real Oskarplast photography (from the company's own Facebook/site archive),
 * curated per category. Categories without confirmed photos (fountains, saunas)
 * intentionally have no assets and fall back to labelled placeholders.
 * alt text is descriptive only — no fabricated claims. TODO: localise alt text.
 */
export interface MediaAsset {
  src: string;
  alt: string;
}

export interface CategoryMedia {
  hero?: MediaAsset;
  object?: MediaAsset;
  outcome?: MediaAsset;
  material?: MediaAsset;
  gallery: MediaAsset[];
}

const baseni: CategoryMedia = {
  hero: { src: '/media/baseni-hero.jpg', alt: 'Reinforced-polyester pool beside a villa with mountain views' },
  object: { src: '/media/baseni-object.jpg', alt: 'Compact plunge pool on a timber deck at a retreat' },
  outcome: { src: '/media/baseni-outcome.jpg', alt: 'Backyard pool lit at night with a garden slide' },
  material: { src: '/media/baseni-material.jpg', alt: 'Blue gel-coat pool surface filling with water' },
  gallery: [
    { src: '/media/baseni-1.jpg', alt: 'Kidney-shaped pool lit at night beside a garden gazebo' },
    { src: '/media/baseni-2.jpg', alt: 'Rooftop swimming pool overlooking a village and mountains' },
    { src: '/media/baseni-3.jpg', alt: 'Rectangular pool with steps during deck installation' },
    { src: '/media/baseni-4.jpg', alt: 'Free-form fibreglass pool on a paved terrace' },
  ],
};

const rezervoari: CategoryMedia = {
  hero: { src: '/media/rezervoari-hero.jpg', alt: 'Large horizontal reinforced-polyester tanks set into a trench' },
  object: { src: '/media/rezervoari-object.jpg', alt: 'Tall reinforced-polyester water tank' },
  outcome: { src: '/media/rezervoari-outcome.jpg', alt: 'Reinforced-polyester treatment station installed underground' },
  material: { src: '/media/rezervoari-material.jpg', alt: 'Green reinforced-polyester tank lowered into a trench' },
  gallery: [
    { src: '/media/rezervoari-1.jpg', alt: 'Excavator lifting a ribbed polyester tank as workers guide it' },
    { src: '/media/rezervoari-2.jpg', alt: 'Reinforced-polyester treatment tanks on site' },
  ],
};

const igralista: CategoryMedia = {
  hero: { src: '/media/igralista-hero.jpg', alt: 'Children playing on a colourful fibreglass playground with slides' },
  object: { src: '/media/igralista-object.jpg', alt: 'Fibreglass playground with slides on artificial turf' },
  gallery: [
    { src: '/media/igralista-hero.jpg', alt: 'Children playing on a colourful fibreglass playground with slides' },
    { src: '/media/igralista-object.jpg', alt: 'Fibreglass playground with slides on artificial turf' },
  ],
};

const plovila: CategoryMedia = {
  hero: { src: '/media/plovila-hero.jpg', alt: 'Reinforced-polyester cabin boat on its trailer in the Oskarplast showroom' },
  object: { src: '/media/plovila-hero.jpg', alt: 'Reinforced-polyester cabin boat on its trailer in the Oskarplast showroom' },
  gallery: [{ src: '/media/plovila-hero.jpg', alt: 'Reinforced-polyester cabin boat on its trailer in the Oskarplast showroom' }],
};

export const categoryMedia: Record<string, CategoryMedia> = {
  baseni,
  rezervoari,
  igralista,
  plovila,
  // No confirmed photography yet — placeholders remain.
  fontani: { gallery: [] },
  'sauni-spa': { gallery: [] },
};

export function getCategoryMedia(slug: string): CategoryMedia {
  return categoryMedia[slug] ?? { gallery: [] };
}

export const siteMedia = {
  hero: { src: '/media/site-hero.jpg', alt: 'Illuminated reinforced-polyester pool at dusk beside a lit pavilion' },
  facility: { src: '/media/facility.jpg', alt: 'Oskarplast crew installing a large polyester tank with a crane' },
};
