import type { Category } from '../types';
import { pools } from './pools';
import { fountains } from './fountains';
import { tanks } from './tanks';
import { playgrounds } from './playgrounds';
import { wellness } from './wellness';
import { marine } from './marine';

export const categories: Category[] = [
  pools,
  fountains,
  tanks,
  playgrounds,
  wellness,
  marine,
].sort((a, b) => a.order - b.order);

export const categorySlugs = categories.map((c) => c.slug);

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
