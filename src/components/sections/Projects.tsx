import { forwardRef, useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { useContent, type Project } from '../../content';
import { useLang } from '../../i18n/LangContext';
import { SectionHeader } from '../ui/SectionHeader';
import { ProjectArt } from '../visuals/ProjectArt';
import { ProjectModal } from './ProjectModal';
import { cn, EASE, pad } from '../../lib/utils';

const ALL = '__all';
const HASH_PREFIX = '#project/';

/** Editorial rhythm for the grid: wide / narrow alternating rows. */
const spans = ['md:col-span-7', 'md:col-span-5', 'md:col-span-5', 'md:col-span-7'];

export function Projects() {
  const { t } = useLang();
  const { projects } = useContent();
  const categories = useMemo(
    () => [ALL, ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects],
  );
  const [filter, setFilter] = useState<string>(ALL);
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const list = filter === ALL ? projects : projects.filter((p) => p.category === filter);
  const open = projects.find((p) => p.slug === openSlug) ?? null;
  const hasSamples = projects.some((p) => p.sample);

  // Deep-linking: #project/<slug> opens that project.
  useEffect(() => {
    const sync = () => {
      const h = window.location.hash;
      setOpenSlug(h.startsWith(HASH_PREFIX) ? decodeURIComponent(h.slice(HASH_PREFIX.length)) : null);
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const openProject = (slug: string) => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    window.location.hash = `project/${slug}`;
  };

  const close = useCallback(() => {
    history.replaceState(null, '', `${window.location.pathname}${window.location.search}#work`);
    setOpenSlug(null);
    lastFocus.current?.focus({ preventScroll: true });
  }, []);

  return (
    <section id="work" aria-labelledby="work-title" className="frame pt-28 md:pt-40">
      <SectionHeader index="03" label={t.work.label} title={t.work.title} id="work-title">
        {t.work.intro}
        {hasSamples && (
          <span className="mt-3 block text-sm">
            {t.work.samplesNote}
          </span>
        )}
      </SectionHeader>

      {/* Filters */}
      <div
        role="toolbar"
        aria-label={t.work.filter}
        className="mt-12 flex gap-2 overflow-x-auto pb-2 md:mt-16 md:flex-wrap md:overflow-visible"
      >
        {categories.map((c) => {
          const count = c === ALL ? projects.length : projects.filter((p) => p.category === c).length;
          const active = filter === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(c)}
              className={cn(
                'relative shrink-0 rounded-full border px-4 py-2 text-sm transition-colors duration-300',
                active ? 'border-fg text-bg' : 'hairline text-muted hover:border-fg/40 hover:text-fg',
              )}
            >
              {active && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-fg"
                  transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                />
              )}
              <span className="relative">
                {c === ALL ? t.work.all : t.category[c as keyof typeof t.category] ?? c} <sup className="font-mono text-[9px] opacity-60">{count}</sup>
              </span>
            </button>
          );
        })}
      </div>

      <LayoutGroup>
        <motion.ul layout className="mt-8 grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-12 md:gap-y-20">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <ProjectCard
                key={p.slug}
                project={p}
                index={projects.indexOf(p)}
                span={list.length === 1 ? 'md:col-span-12' : spans[i % spans.length]}
                tall={i % 4 === 0 || i % 4 === 3}
                onOpen={() => openProject(p.slug)}
              />
            ))}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>

      <ProjectModal project={open} onClose={close} />
    </section>
  );
}

interface CardProps {
  project: Project;
  index: number;
  span: string;
  tall: boolean;
  onOpen: () => void;
}

const ProjectCard = forwardRef<HTMLLIElement, CardProps>(function ProjectCard(
  { project: p, index, span, tall, onOpen },
  ref,
) {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 6);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 6);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.li
      ref={ref}
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease: EASE }}
      className={cn('col-span-1 flex flex-col', span)}
    >
      <article aria-labelledby={`project-${p.slug}`} className="group flex flex-1 flex-col">
        <div style={{ perspective: 1200 }}>
          <motion.div
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            onClick={onOpen}
            data-cursor="View"
            style={{ rotateX: rx, rotateY: ry }}
            className={cn(
              'relative cursor-pointer overflow-hidden border hairline bg-surface',
              tall ? 'aspect-[4/3] md:aspect-[16/11]' : 'aspect-[4/3]',
            )}
          >
            <div className="absolute inset-0 transition-transform duration-[1.2s] ease-expo group-hover:scale-[1.04]">
              {p.cover ? (
                <img
                  src={p.cover}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              ) : (
                <ProjectArt
                  variant={p.art ?? 'grid'}
                  seed={p.slug}
                  title={p.title}
                  className="h-full w-full"
                />
              )}
            </div>
            <div className="absolute start-4 top-4 flex gap-2">
              <span className="rounded-full bg-bg/80 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-fg backdrop-blur">
                {t.category[p.category]}
              </span>
              {p.sample && (
                <span className="rounded-full bg-accent px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-bg">
                  {t.work.sample}
                </span>
              )}
            </div>
            <span className="absolute end-4 top-4 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-fg text-bg opacity-0 transition-all duration-500 ease-expo group-hover:translate-y-0 group-hover:opacity-100">
              <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" className="rtl:-scale-x-100" />
            </span>
          </motion.div>
        </div>

        <div className="mt-5 grid grid-cols-[auto_1fr] gap-x-5">
          <span className="pt-1.5 font-mono text-xs text-muted">{pad(index + 1)}</span>
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3
                id={`project-${p.slug}`}
                className="font-display text-2xl font-medium tracking-[-0.02em] md:text-3xl"
              >
                {p.title}
              </h3>
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                {t.status[p.status]}
                {p.year ? ` · ${p.year}` : ''}
              </span>
            </div>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted md:text-[15px]">{p.summary}</p>
            <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-muted/90" aria-label={t.work.technologies}>
              {p.tech.map((tech) => (
                <li key={tech}>/{tech}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onOpen}
                className="group/link inline-flex items-center gap-2 text-sm font-medium"
              >
                <span className="bg-gradient-to-r from-accent to-accent bg-[length:0%_1px] bg-left-bottom rtl:bg-right-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-expo group-hover/link:bg-[length:100%_1px]">
                  {t.work.view}
                </span>
                <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" className="rtl:-scale-x-100" />
              </button>
              {p.links?.live && (
                <a
                  href={p.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
                >
                  {t.work.live}
                  <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    </motion.li>
  );
});
