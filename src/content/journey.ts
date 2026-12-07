import type { JourneyEntry } from './types';

/**
 * EXPERIENCE & JOURNEY — newest first (order is kept exactly as written).
 * kind: 'education' | 'work' | 'initiative' | 'project'
 * Entries marked `draft: true` are templates; hide them with `site.showDrafts = false`.
 */
export const journey: JourneyEntry[] = [
  {
    kind: 'initiative',
    period: 'Ongoing',
    title: 'Bokashi Gaza',
    organization: 'Community environmental initiative',
    description:
      'Bringing bio-fermentation to Gaza’s displacement camps: turning food waste into a usable resource for small-scale farming, starting with a small, monitored pilot with families and volunteers. Built the initiative’s website',
    tags: ['Biotechnology', 'Community', 'Web'],
  },
  {
    kind: 'project',
    period: '2026',
    title: 'Ofoq Educational Center — app & website',
    organization: 'Ofoq Educational Center',
    description:
      'Designed and built a full offline Android management system for the centre — students, teachers, attendance, fees, payroll, reports and encrypted backups — together with its public website for registration and fees',
    tags: ['Kotlin', 'Jetpack Compose', 'Web'],
  },
  {
    kind: 'project',
    period: '2026',
    title: 'Tuyour Al-Shams Camp Management',
    organization: 'Displacement camp administration',
    description:
      'Built an offline-first app for running a displacement camp: families and tents, health cases, aid campaigns and distribution, complaints, committees and field visits — with permission-based protection of sensitive data',
    tags: ['JavaScript', 'Capacitor', 'Digital solutions'],
  },
  {
    kind: 'education',
    period: 'Nov 2025 — Jan 2026',
    title: 'UX/UI Design course',
    organization: 'Learn More Institute for Training & Development',
    description: 'A 50-hour training course in user experience and interface design',
    tags: ['UI/UX'],
  },
  {
    kind: 'initiative',
    period: 'Jun 2022',
    title: 'Creative Scientists — Scientific Camp',
    organization: 'Faculty of Science, Islamic University of Gaza',
    description:
      'Took part in a scientific camp held in the Faculty of Science laboratories, and was thanked by the Faculty for a considerable contribution to its success',
    tags: ['Science', 'Laboratory'],
  },
  {
    kind: 'education',
    period: 'Feb — Mar 2021',
    title: 'Computer Driving License & First Aid training',
    organization: 'Pixel Center for IT · Forsa Center for Training & Development',
    description:
      'Completed the Computer Driving License (CDL) course with an Excellent grade (50 hours), and an 18-hour course in nursing and first-aid skills',
    tags: ['Computing', 'Health'],
  },
  {
    kind: 'education',
    period: 'Jan — Feb 2013',
    title: 'Accelerated Learning for Excellence',
    organization: 'Save Youth Future Society · Mercy Corps · USAID',
    description:
      'A 72-hour programme for outstanding students: computer literacy (ICDL), leadership and life skills, and advanced English',
    tags: ['ICDL', 'Leadership', 'English'],
  },
  {
    kind: 'education',
    period: 'Year — Year',
    title: 'Biotechnology studies',
    organization: 'University / institution',
    description:
      'Template entry: add your degree or programme, years and focus areas, then remove `draft: true`',
    tags: ['Biotechnology'],
    draft: true,
  },
];
