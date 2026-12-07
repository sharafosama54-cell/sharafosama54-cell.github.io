import type { contact as ContactConfig } from '../content/site';

export type SocialKey = 'email' | 'linkedin' | 'github' | 'whatsapp';

export interface SocialLink {
  key: SocialKey;
  label: string;
  /** Display text, e.g. the address or handle. */
  value: string | null;
  href: string | null;
  external: boolean;
}

const handleFromUrl = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

/** Turns the contact config into ready-to-render links. Unset channels get `href: null`. */
export function socialLinks(c: typeof ContactConfig): SocialLink[] {
  const wa = c.whatsapp?.replace(/[^\d]/g, '') || null;
  return [
    {
      key: 'email',
      label: 'Email',
      value: c.email,
      href: c.email ? `mailto:${c.email}` : null,
      external: false,
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      value: c.linkedin ? handleFromUrl(c.linkedin) : null,
      href: c.linkedin,
      external: true,
    },
    {
      key: 'github',
      label: 'GitHub',
      value: c.github ? handleFromUrl(c.github) : null,
      href: c.github,
      external: true,
    },
    {
      key: 'whatsapp',
      label: 'WhatsApp',
      value: wa ? `+${wa}` : null,
      href: wa ? `https://wa.me/${wa}` : null,
      external: true,
    },
  ];
}
