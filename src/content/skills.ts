import type { SkillGroup } from './types';

/**
 * Skill groups. `focus` lists areas of work and interest — add, remove or reorder freely.
 * There are intentionally no percentage bars or levels.
 */
export const skills: SkillGroup[] = [
  {
    id: 'biotech',
    title: 'Biotechnology',
    icon: 'dna',
    description:
      'A scientific foundation in how living systems work, and how they can be studied, measured and engineered',
    focus: ['Molecular biology', 'Genetics', 'Laboratory methods', 'Bioinformatics', 'Scientific research'],
  },
  {
    id: 'dev',
    title: 'Programming & Development',
    icon: 'code',
    description:
      'Building software and web applications with clean, maintainable code and a focus on the people who use them',
    focus: ['Web development', 'TypeScript & JavaScript', 'React', 'Python', 'Data & automation'],
  },
  {
    id: 'design',
    title: 'UI/UX Design',
    icon: 'pen',
    description:
      'Designing interfaces that feel calm and obvious — from research and structure to the last visual detail',
    focus: ['User research', 'Information architecture', 'Interface design', 'Prototyping', 'Design systems'],
  },
  {
    id: 'marketing',
    title: 'Digital Marketing',
    icon: 'megaphone',
    description:
      'Positioning ideas and products clearly, and reaching the right audience with honest, useful communication',
    focus: ['Brand positioning', 'Content strategy', 'Social media', 'Analytics', 'SEO basics'],
  },
  {
    id: 'pm',
    title: 'Project Management',
    icon: 'workflow',
    description:
      'Turning ambitious ideas into scoped plans, steady progress and finished work, alone or with a team',
    focus: ['Planning & scoping', 'Agile workflows', 'Team coordination', 'Prioritisation', 'Documentation'],
  },
  {
    id: 'problem-solving',
    title: 'Creative Problem Solving',
    icon: 'lightbulb',
    description:
      'Approaching problems from several disciplines at once and looking for the simplest solution that works',
    focus: ['Systems thinking', 'Rapid ideation', 'First-principles reasoning', 'Experimentation', 'Visual thinking'],
  },
];
