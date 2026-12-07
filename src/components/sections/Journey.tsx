import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, GraduationCap, Rocket, Sparkles, type LucideIcon } from 'lucide-react';
import { useContent, type JourneyKind } from '../../content';
import { useLang } from '../../i18n/LangContext';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { EmptyState } from '../ui/EmptyState';

const kindIcon: Record<JourneyKind, LucideIcon> = {
  education: GraduationCap,
  work: Briefcase,
  initiative: Sparkles,
  project: Rocket,
};

export function Journey() {
  const { t } = useLang();
  const { journey } = useContent();
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 70%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <section id="journey" aria-labelledby="journey-title" className="frame pt-28 md:pt-40">
      <SectionHeader index="04" label={t.journey.label} title={t.journey.title} id="journey-title">
        {t.journey.intro}
      </SectionHeader>

      {journey.length === 0 ? (
        <EmptyState className="mt-14">{t.journey.empty}</EmptyState>
      ) : (
        <ol ref={listRef} className="relative mt-14 md:mt-20">
          {/* Track + scroll-linked fill */}
          <span aria-hidden="true" className="absolute bottom-0 start-[7px] top-0 w-px bg-fg/10 md:start-[calc(25%+7px)]" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: progress }}
            className="absolute bottom-0 start-[7px] top-0 w-px origin-top bg-accent md:start-[calc(25%+7px)]"
          />

          {journey.map((entry, i) => {
            const Icon = kindIcon[entry.kind];
            return (
              <li key={`${entry.title}-${i}`} className="relative grid grid-cols-1 pb-14 last:pb-0 md:grid-cols-4">
                <Reveal className="mb-3 ps-10 md:mb-0 md:ps-0 md:pe-10 md:text-end" y={16}>
                  <p className="font-mono text-xs uppercase tracking-wider text-muted">{entry.period}</p>
                </Reveal>

                <span
                  aria-hidden="true"
                  className="absolute start-0 top-0.5 grid h-[15px] w-[15px] place-items-center rounded-full border border-accent bg-bg md:start-[25%]"
                >
                  <span className="h-[5px] w-[5px] rounded-full bg-accent" />
                </span>

                <Reveal className="ps-10 md:col-span-3" delay={0.05}>
                  <div className="group max-w-3xl">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                        <Icon size={12} strokeWidth={1.5} aria-hidden="true" />
                        {t.journeyKind[entry.kind]}
                      </span>
                      {entry.draft && (
                        <span className="rounded-full border border-dashed border-fg/30 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-muted">
                          {t.journey.template}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-medium tracking-[-0.02em] md:text-3xl">
                      {entry.title}
                    </h3>
                    {entry.organization && <p className="mt-1 text-sm text-fg/80">{entry.organization}</p>}
                    <p className="mt-4 text-[15px] leading-relaxed text-muted">{entry.description}</p>
                    {entry.tags && entry.tags.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {entry.tags.map((tag) => (
                          <li key={tag} className="rounded-full bg-fg/[0.05] px-3 py-1 text-xs text-fg/80">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
