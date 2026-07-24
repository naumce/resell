/** Primary navigation. `key` maps to the `nav` message namespace. */
export const navLinks = [
  { key: 'products', href: '/proizvodi' },
  { key: 'projects', href: '/proekti' },
  { key: 'about', href: '/za-nas' },
  { key: 'contact', href: '/kontakt' },
] as const;

export type NavLink = (typeof navLinks)[number];
