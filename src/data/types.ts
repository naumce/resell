import type { Locale } from '@/i18n/routing';

/** A string provided in all three supported languages. */
export type Localized = Record<Locale, string>;

/**
 * A placeholder for real Oskar Plast photography that does not exist yet.
 * Components render a clearly-labeled visual stand-in; nothing is presented as a real project.
 */
export interface MediaPlaceholder {
  id: string;
  kind: 'product' | 'material' | 'project' | 'process' | 'detail';
  ratio?: '16:9' | '4:5' | '1:1' | '3:2' | '21:9';
  caption?: Localized;
  tone?: 'light' | 'dark';
}

export interface MaterialTrait {
  id: string;
  /** A property generally true of reinforced polyester — phrased without fabricated numbers. */
  title: Localized;
  note: Localized;
}

export interface EngineeringLayer {
  id: string;
  label: Localized;
  annotation: Localized;
  /** Illustrative only; rendered with a "≈ / —" placeholder marker until confirmed. */
  measure?: string;
}

export interface ConfigOptionValue {
  id: string;
  label: Localized;
}

export interface ConfigOption {
  id: string;
  title: Localized;
  values: ConfigOptionValue[];
}

export interface ProductEntry {
  id: string;
  /** Model / product name — placeholder until confirmed by Oskar Plast. */
  name: Localized;
  use: Localized;
  placeholder: boolean;
}

export type ProjectSector =
  | 'residential'
  | 'hospitality'
  | 'tourism'
  | 'municipal'
  | 'industrial'
  | 'transport'
  | 'custom';

export interface ProjectCase {
  id: string;
  sector: ProjectSector;
  title: Localized;
  summary: Localized;
  placeholder: boolean;
}

export interface CategoryObjectDetail {
  id: string;
  label: Localized;
  text: Localized;
}

export interface Category {
  slug: string;
  order: number;
  /** Per-category tint inside the resin-aqua family. */
  accent: string;
  /** Internal note describing the core visual metaphor for this category. */
  metaphor: string;
  name: Localized;
  eyebrow: Localized;
  headline: Localized;
  support: Localized;
  primaryCta: 'quote' | 'consult' | 'discuss';
  object: {
    title: Localized;
    body: Localized;
    details: CategoryObjectDetail[];
  };
  outcome: {
    title: Localized;
    body: Localized;
    points: Localized[];
  };
  material: {
    title: Localized;
    body: Localized;
    traits: MaterialTrait[];
  };
  engineering?: {
    title: Localized;
    body: Localized;
    layers: EngineeringLayer[];
  };
  configurator?: {
    title: Localized;
    body: Localized;
    options: ConfigOption[];
  };
  products: ProductEntry[];
  projects: ProjectCase[];
}
