import type { Value } from './types';

/**
 * ───────────────────────────────────────────────────────────────
 *  PERSONAL DETAILS — edit freely.
 *  Anything left as `null` is hidden on the published site
 *  (and shown as a reminder only while running `npm run dev`).
 * ───────────────────────────────────────────────────────────────
 */
export const site = {
  name: 'Sharaf Osama AlTibi',
  shortName: 'Sharaf AlTibi',
  firstName: 'Sharaf',
  lastName: 'AlTibi',
  nickname: 'Abu Al-Ezz',
  nameArabic: 'شرف أسامة الطيبي',
  nicknameArabic: 'أبو العز',

  role: 'Biotechnology · Software · Design',
  tagline: 'Working where living systems meet digital ones',
  intro:
    'I combine a grounding in biotechnology with software development and interface design — turning ideas into clear, useful digital products and projects with a long horizon',

  /** e.g. 'Amman, Jordan'. `null` hides it. */
  location: null as string | null,

  /** Short status line in the hero. `null` hides it. */
  availability: 'Open to collaborations' as string | null,

  /**
   * Portrait image in /public, e.g. '/images/portrait.webp' (portrait ratio ~3:4).
   * `null` shows a typographic monogram instead.
   */
  photo: '/images/portrait.webp' as string | null,

  /**
   * Optional cut-out of the same portrait with a TRANSPARENT background (PNG/WebP).
   * When set, it is shown on a backdrop designed for the site instead of `photo`.
   */
  photoCutout: '/images/portrait-cutout.webp' as string | null,

  /** Public URL once deployed, e.g. 'https://sharaf.dev'. Used for SEO. */
  url: 'https://sharafosama54-cell.github.io/' as string | null,

  /** Set to `false` before publishing to hide every entry marked `draft: true`. */
  showDrafts: true,
};

/**
 * Contact channels. `null` = not shown on the published site.
 * whatsapp: international format, digits only, e.g. '9627XXXXXXXX'.
 * formEndpoint: a form service URL (e.g. Formspree 'https://formspree.io/f/xxxx').
 * Without an endpoint the form opens the visitor's mail app addressed to `email`.
 */
export const contact = {
  email: 'sharafosama54@gmail.com' as string | null,
  linkedin: 'https://www.linkedin.com/in/sharafaltibi' as string | null,
  github: 'https://github.com/sharafosama54-cell' as string | null,
  whatsapp: '970592147679' as string | null,
  formEndpoint: null as string | null,
};

export const about = {
  statement:
    'I am drawn to systems — the ones inside a cell and the ones inside a codebase. Both reward patience, precision and a clear view of the whole',
  paragraphs: [
    'My path starts in biotechnology, where I learned to respect evidence, method and the complexity of living things. Alongside it I build software and design interfaces, because the tools we use shape what we are able to discover and create',
    'I like work that crosses boundaries: a data tool that a researcher actually enjoys using, a digital product that solves a real operational problem, or a creative project that makes a complex idea feel simple',
  ],
  vision:
    'To build products and ventures that bring scientific thinking and thoughtful design to everyday problems — and to grow into someone who can carry an idea from the lab bench to the market',
  interests: [
    'Bioinformatics & computational biology',
    'Health and life-science technology',
    'Product design & design systems',
    'Web & software engineering',
    'Startups and new ventures',
    'Visual identity & creative direction',
  ],
};

export const values: Value[] = [
  {
    title: 'Clarity',
    text: 'Understand the problem before solving it. Simple answers usually come from careful questions',
  },
  {
    title: 'Craft',
    text: 'Details are where quality lives — in code, in an interface and in an experiment',
  },
  {
    title: 'Integrity',
    text: 'Honest work, honest claims. Results should be reproducible and promises kept',
  },
  {
    title: 'Curiosity',
    text: 'Keep learning across disciplines. The most interesting ideas sit between fields',
  },
];
