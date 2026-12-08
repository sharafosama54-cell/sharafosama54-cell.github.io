import type { Achievement } from './types';

/**
 * ACHIEVEMENTS & CERTIFICATES
 * Shown newest → oldest automatically, using `sortDate` (YYYY-MM-DD).
 * - image: file in /public/images/certificates/ — clicking the card opens it.
 * - url: a verification / credential link (shown as "Verify credential").
 *
 * Privacy: the published Pixel CDL image has the national number, ID number and
 * date of birth blurred. Always blur personal identifiers before adding an image.
 */
export const achievements: Achievement[] = [
  {
    kind: 'certificate',
    icon: 'marketing',
    title: 'Life Skills, Digital Marketing & Freelancing',
    issuer: 'Ajyal Association for Creativity & Development · PNGO · UNDP',
    date: 'Sep – Nov 2026',
    sortDate: '2026-11-20',
    hours: '80 training hours',
    note: 'Certificate of participation, Stabilization Response Mechanism project in Gaza',
    image: '/images/certificates/ajyal-undp-life-skills-2026.jpg',
  },
  {
    kind: 'course',
    icon: 'design',
    title: 'UX/UI Design',
    issuer: 'Learn More Institute for Training & Development',
    date: 'Nov 2025 – Jan 2026',
    sortDate: '2026-01-17',
    hours: '50 training hours',
    image: '/images/certificates/learn-more-uxui-2026.jpg',
  },
  {
    kind: 'participation',
    icon: 'science',
    title: 'Creative Scientists — Scientific Camp',
    issuer: 'Faculty of Science, Islamic University of Gaza',
    date: 'Jun 2022',
    sortDate: '2022-06-20',
    note: 'Recognised for a considerable contribution to the camp, held in the Faculty of Science laboratories',
    image: '/images/certificates/iug-creative-scientists-2022.jpg',
  },
  {
    kind: 'certificate',
    icon: 'computer',
    title: 'Computer Driving License (CDL)',
    issuer: 'Pixel Center for Information Technology',
    date: 'Feb – Mar 2021',
    sortDate: '2021-03-22',
    hours: '50 training hours',
    note: 'Grade: Excellent. Centre licensed by the Ministry of Education and Higher Education',
    image: '/images/certificates/pixel-cdl-2021.jpg',
  },
  {
    kind: 'course',
    icon: 'health',
    title: 'Nursing & First Aid Skills',
    issuer: 'Forsa Center for Training & Development, with Zad Youth Center',
    date: 'Feb 2021',
    sortDate: '2021-02-10',
    hours: '18 training hours',
    image: '/images/certificates/forsa-nursing-first-aid-2021.jpg',
  },
  {
    kind: 'certificate',
    icon: 'education',
    title: 'Accelerated Learning for Excellence (ALE)',
    issuer: 'Save Youth Future Society · Mercy Corps · USAID',
    date: 'Jan – Feb 2013',
    sortDate: '2013-02-28',
    hours: '72 training hours',
    note: 'Palestinian Community Assistance Program: computer literacy (ICDL), leadership & life skills, advanced English',
    image: '/images/certificates/mercy-corps-pcap-2013.jpg',
  },
];
