export { site, contact, about, values } from './site';
export { skills } from './skills';
export { projects } from './projects';
export { useContent } from './useContent';
export type * from './types';

/** Navigation — order matches the page. Labels come from the i18n strings (t.nav[id]). */
export const sections = [
  { id: 'about' },
  { id: 'expertise' },
  { id: 'work' },
  { id: 'journey' },
  { id: 'recognition' },
  { id: 'contact' },
] as const;

export type SectionId = (typeof sections)[number]['id'];
