import { ArrowUp } from 'lucide-react';
import { sections, useContent } from '../../content';
import { useLang } from '../../i18n/LangContext';
import { Reveal } from '../ui/Reveal';
import { socialLinks } from '../../lib/social';

export function Footer() {
  const { t, alt } = useLang();
  const { site, contact } = useContent();
  const year = new Date().getFullYear();
  const socials = socialLinks(contact).filter((s) => s.href);

  return (
    <footer className="relative mt-24 border-t hairline pb-8 pt-16 md:mt-40">
      <div className="frame">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 md:col-span-6">
            <p className="eyebrow mb-4">{t.footer.navigate}</p>
            <ul className="grid grid-cols-2 gap-y-2 text-sm sm:grid-cols-3">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-muted transition-colors hover:text-fg">
                    {t.nav[s.id]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {socials.length > 0 && (
            <div className="col-span-12 sm:col-span-6 md:col-span-3">
              <p className="eyebrow mb-4">{t.footer.elsewhere}</p>
              <ul className="space-y-2 text-sm">
                {socials.map((s) => (
                  <li key={s.key}>
                    <a
                      href={s.href!}
                      target={s.external ? '_blank' : undefined}
                      rel={s.external ? 'noopener noreferrer' : undefined}
                      className="text-muted transition-colors hover:text-fg"
                    >
                      {t.contact.channels[s.key]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="col-span-12 sm:col-span-6 md:col-span-3 md:text-end">
            <a
              href="#top"
              className="group inline-flex items-center gap-3 text-sm text-muted transition-colors hover:text-fg"
            >
              {t.footer.top}
              <span className="grid h-9 w-9 place-items-center rounded-full border hairline transition-transform duration-500 ease-expo group-hover:-translate-y-1">
                <ArrowUp size={14} strokeWidth={1.5} />
              </span>
            </a>
          </div>
        </div>

        <Reveal className="mt-20 select-none md:mt-28" y={40}>
          <p
            aria-hidden="true"
            className="whitespace-nowrap font-display text-[clamp(3rem,13.5vw,15rem)] font-medium leading-[0.9] tracking-[-0.05em]"
          >
            <span className="text-outline">{site.firstName}</span> {site.lastName}
          </p>
        </Reveal>

        <div className="mt-10 flex flex-col gap-3 border-t hairline pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name} — {t.footer.rights}
          </p>
          <p className="font-mono uppercase tracking-[0.18em]">
            {site.nickname} ·{' '}
            <span lang={alt.lang} dir={alt.dir}>
              {site.nicknameArabic}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
