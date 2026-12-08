/**
 * Content types for the whole site.
 * Edit the data files next to this one — never the components — to change what the site says.
 */

export type ProjectCategory =
  | 'Biotechnology'
  | 'Software'
  | 'UI/UX'
  | 'Digital Solutions'
  | 'Creative'
  | 'Entrepreneurship';

/** Visual preview style generated in code when a project has no cover image. */
export type ArtVariant = 'helix' | 'grid' | 'orbit' | 'wave' | 'cells' | 'type';

export type ProjectStatus = 'concept' | 'in-progress' | 'completed';

export interface Project {
  /** Unique, URL-safe id. Used in the link `#project/<slug>`. */
  slug: string;
  title: string;
  /** One or two sentences shown on the card. */
  summary: string;
  /** Paragraphs shown inside the project view. */
  description: string[];
  category: ProjectCategory;
  tech: string[];
  status: ProjectStatus;
  year?: string;
  role?: string;
  highlights?: string[];
  /**
   * `true` marks an editable starter entry, not a real piece of work.
   * It is labelled "Sample" on the site. Delete it or set to `false` once real.
   */
  sample?: boolean;
  /** Path to an image in /public, e.g. '/images/projects/my-app.webp'. */
  cover?: string;
  /** Used when there is no cover image. */
  art?: ArtVariant;
  links?: {
    live?: string;
    repo?: string;
    caseStudy?: string;
  };
}

export type SkillIcon = 'dna' | 'code' | 'pen' | 'megaphone' | 'workflow' | 'lightbulb';

export interface SkillGroup {
  id: string;
  title: string;
  icon: SkillIcon;
  description: string;
  /** Areas of focus and interest. Deliberately no proficiency levels. */
  focus: string[];
}

export type JourneyKind = 'education' | 'work' | 'initiative' | 'project';

export interface JourneyEntry {
  kind: JourneyKind;
  /** Free text, e.g. '2024 — Present'. */
  period: string;
  title: string;
  organization?: string;
  description: string;
  tags?: string[];
  /** Draft entries are template text; hide them all with `site.showDrafts = false`. */
  draft?: boolean;
}

export type AchievementKind = 'certificate' | 'course' | 'award' | 'participation';

/** Subject icon shown on the certificate card. */
export type AchievementIcon = 'design' | 'science' | 'computer' | 'health' | 'education' | 'marketing';

export interface Achievement {
  kind: AchievementKind;
  /** Subject icon; falls back to an icon for the kind. */
  icon?: AchievementIcon;
  title: string;
  issuer: string;
  /** Display text, e.g. 'Nov 2025 – Jan 2026'. */
  date?: string;
  /**
   * Sort key, 'YYYY-MM' or 'YYYY-MM-DD' — use the completion / issue date.
   * The list is shown newest first automatically.
   */
  sortDate?: string;
  /** e.g. '50 training hours'. */
  hours?: string;
  /** One short line of extra detail (topics, grade, partners). */
  note?: string;
  /** Path to a certificate image in /public, e.g. '/images/certificates/x.webp'. */
  image?: string;
  /** Verification or credential link. */
  url?: string;
  draft?: boolean;
}

export interface Value {
  title: string;
  text: string;
}
