import type { Project } from './types';

/**
 * PROJECTS — shown in this order.
 * To add one: copy an entry, give it a unique `slug`, and fill in the details.
 * `cover` = screenshot in /public/images/projects/ (otherwise generated `art` is shown).
 * `links.live` shows the "Live Demo" button; `links.repo` shows "Source code".
 */
export const projects: Project[] = [
  {
    slug: 'bokashi-gaza',
    title: 'Bokashi Gaza',
    summary:
      'A community environmental initiative turning food waste in Gaza’s displacement camps into a usable resource through closed bio-fermentation',
    description: [
      'In Gaza’s displacement camps, food scraps pile up near tents, bringing odours and insects. Bokashi Gaza proposes a simple biological answer: fermenting suitable food waste in sealed containers with beneficial micro-organisms, so it can later be treated and used in small-scale farming',
      'The website presents the problem, explains the anaerobic fermentation process step by step, sets out the expected environmental and community impact, and invites families and volunteers to join a small, monitored pilot. It is careful to frame Bokashi as a supporting community step, not a replacement for municipal waste collection',
    ],
    category: 'Biotechnology',
    tech: ['HTML', 'CSS', 'JavaScript', 'Responsive RTL design', 'GitHub Pages'],
    status: 'in-progress',
    role: 'Initiative website — design & development',
    highlights: [
      'Applies bio-fermentation (Bokashi) to a real humanitarian context',
      'Explains a scientific process in plain Arabic for families and volunteers',
      'Pilot-first approach: small scope, awareness sessions, measured results',
    ],
    cover: '/images/projects/bokashi-gaza.png',
    links: {
      live: 'https://sharafosama54-cell.github.io/Bookashigazaa/',
      repo: 'https://github.com/sharafosama54-cell/Bookashigazaa',
    },
  },
  {
    slug: 'ofoq-center-app',
    title: 'Ofoq — Center Management App',
    summary:
      'A native Android app that runs an entire educational centre from a phone: students, teachers, groups, attendance, fees, payroll and reports — fully offline',
    description: [
      'Ofoq (أفق) is a complete management system for an educational centre, built as a native Android app with an Arabic right-to-left interface and light and dark modes. It works entirely offline and does not even request internet permission, so the centre’s data stays on the device',
      'It covers the full operation: students and guardians, teachers and their pay rates, subjects, groups and timetables with clash prevention, enrolment and withdrawal, attendance, fees, payments and receipts, teacher payouts, expenses, the cash box, notifications and tasks. Business rules and permissions are enforced in a service layer, and every financial operation runs inside a database transaction',
      'Data safety was a priority: encrypted backups (AES-256-GCM) with verification and restore, Excel/CSV import of students with a preview, and export of reports to PDF, Excel and CSV',
    ],
    category: 'Software',
    tech: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Room', 'Hilt', 'Coroutines & Flow', 'MVVM / Clean Architecture'],
    status: 'completed',
    year: '2026',
    role: 'Product design & Android development',
    highlights: [
      '29-table database and 20 filterable, exportable reports',
      '5 roles and 25 fine-grained permissions, with an audit log',
      'Encrypted backup & restore; signed release build (v1.4.0)',
      '68 automated tests passing',
    ],
    cover: '/images/projects/ofoq-app.svg',
  },
  {
    slug: 'ofoq-center-website',
    title: 'Ofoq Educational Center — Website',
    summary:
      'The public website of Ofoq Educational Center: who the centre is, the stages it teaches, fees, and online registration',
    description: [
      'Ofoq Educational Center offers foundational and academic tutoring for students from early foundations up to Tawjihi (grade 12). The website introduces the centre and its goals, lists the available educational stages and grades, and lets parents register a student and check fees online',
      'It is designed in Arabic, right-to-left, with a clear visual identity based on the centre’s logo, and works well on phones — where most parents will open it',
    ],
    category: 'Digital Solutions',
    tech: ['PHP', 'HTML', 'CSS', 'Responsive RTL design'],
    status: 'completed',
    role: 'Design & development',
    highlights: [
      'Online student registration and a public fees page',
      'Mobile-first Arabic interface',
      'Companion to the Ofoq management app',
    ],
    cover: '/images/projects/ofuq-center-website.png',
    links: {
      live: 'https://ofuq-center.free.je',
    },
  },
  {
    slug: 'tuyour-alshams-camp',
    title: 'Tuyour Al-Shams — Camp Management',
    summary:
      'An offline-first Android app for managing a displacement camp: families, tents, health cases, aid distribution, complaints and field work',
    description: [
      'Tuyour Al-Shams (طيور الشمس) Camp Management helps camp administrators keep an organised, reliable record of a displacement camp in difficult conditions — without depending on a stable internet connection',
      'It tracks tents and families (including moves between tents), individual members, children’s files, medical cases, injuries and disabilities. It also manages partner organisations, aid campaigns, distribution rounds and recipients, complaints, committees, tasks, events with attendance, and field visits, with search, reports and administration',
      'Sensitive fields can be hidden based on the user’s permissions, protecting families’ private information',
    ],
    category: 'Software',
    tech: ['JavaScript', 'Capacitor (Android)', 'Bootstrap RTL', 'Local database', 'PWA'],
    status: 'completed',
    year: '2026',
    role: 'Design & development',
    highlights: [
      '20 connected record types, from tents to aid recipients',
      '15 built-in reports',
      'Permission-based masking of sensitive data',
    ],
    cover: '/images/projects/tuyour-alshams-app.png',
  },
];
