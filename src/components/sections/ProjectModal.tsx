import { useEffect, useRef, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, X } from 'lucide-react';
import type { Project } from '../../content';
import { ProjectArt } from '../visuals/ProjectArt';
import { useScrollLock } from '../../hooks/useScrollLock';
import { EASE } from '../../lib/utils';
import { useLang } from '../../i18n/LangContext';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { t } = useLang();
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  useScrollLock(Boolean(project));

  useEffect(() => {
    if (!project) return;
    const timer = window.setTimeout(() => closeRef.current?.focus(), 50);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      // Keep keyboard focus inside the dialog
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal"
          className="fixed inset-0 z-[75] flex items-end justify-center md:items-stretch md:justify-end rtl:md:justify-start"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <button
            type="button"
            aria-label={t.work.closeProject}
            tabIndex={-1}
            onClick={onClose}
            className="absolute inset-0 bg-bg/70 backdrop-blur-sm"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="relative flex max-h-[92svh] w-full flex-col overflow-hidden border-t hairline bg-bg md:max-h-none md:w-[min(860px,92vw)] md:border-s md:border-t-0"
            initial={{ y: '100%', x: 0 }}
            animate={{ y: 0, x: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div className="flex items-center justify-between border-b hairline px-5 py-4 md:px-8">
              <span className="eyebrow">
                {t.category[project.category]} · {t.status[project.status]}
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={t.work.close}
                className="grid h-10 w-10 place-items-center rounded-full border hairline transition-colors hover:border-accent hover:text-accent"
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>

            <div className="overflow-y-auto overscroll-contain">
              <motion.div
                className="aspect-[16/9] w-full overflow-hidden border-b hairline"
                initial={{ clipPath: 'inset(0 0 100% 0)' }}
                animate={{ clipPath: 'inset(0 0 0% 0)' }}
                transition={{ duration: 1, ease: EASE, delay: 0.25 }}
              >
                {project.cover ? (
                  <img src={project.cover} alt="" className="h-full w-full object-cover" />
                ) : (
                  <ProjectArt
                    variant={project.art ?? 'grid'}
                    seed={project.slug}
                    title={project.title}
                    className="h-full w-full"
                  />
                )}
              </motion.div>

              <div className="px-5 py-8 md:px-8 md:py-10">
                {project.sample && (
                  <p className="mb-6 inline-block rounded-full border border-accent/50 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-accent">
                    {t.work.sampleBanner}
                  </p>
                )}
                <h2
                  id="modal-title"
                  className="font-display text-[clamp(2rem,5vw,3.5rem)] font-medium leading-[1] tracking-[-0.035em]"
                >
                  {project.title}
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-fg/90">{project.summary}</p>

                <dl className="mt-10 grid grid-cols-2 gap-6 border-y hairline py-6 sm:grid-cols-4">
                  <Meta label={t.work.field} value={t.category[project.category]} />
                  <Meta label={t.work.status} value={t.status[project.status]} />
                  {project.year && <Meta label={t.work.year} value={project.year} />}
                  {project.role && <Meta label={t.work.role} value={project.role} />}
                </dl>

                <div className="mt-10 space-y-4 text-[15px] leading-relaxed text-muted md:text-base">
                  {project.description.map((d, i) => (
                    <p key={i}>{d}</p>
                  ))}
                </div>

                {project.highlights && project.highlights.length > 0 && (
                  <div className="mt-10">
                    <p className="eyebrow mb-4">{t.work.highlights}</p>
                    <ul className="space-y-2">
                      {project.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-[15px]">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-10">
                  <p className="eyebrow mb-4">{t.work.techMethods}</p>
                  <ul className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <li key={tech} className="rounded-full border hairline px-3 py-1.5 text-sm">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                {(project.links?.live || project.links?.repo || project.links?.caseStudy) && (
                  <div className="mt-12 flex flex-wrap gap-3">
                    {project.links?.live && (
                      <ModalLink href={project.links.live} solid>
                        {t.work.live} <ArrowUpRight size={15} strokeWidth={1.5} className="rtl:-scale-x-100" />
                      </ModalLink>
                    )}
                    {project.links?.caseStudy && (
                      <ModalLink href={project.links.caseStudy}>
                        {t.work.caseStudy} <ArrowUpRight size={15} strokeWidth={1.5} className="rtl:-scale-x-100" />
                      </ModalLink>
                    )}
                    {project.links?.repo && (
                      <ModalLink href={project.links.repo}>
                        <Github size={15} strokeWidth={1.5} /> {t.work.repo}
                      </ModalLink>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="eyebrow !text-[10px]">{label}</dt>
      <dd className="mt-1.5 text-sm">{value}</dd>
    </div>
  );
}

function ModalLink({ href, solid, children }: { href: string; solid?: boolean; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={
        solid
          ? 'inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-medium text-bg transition-colors hover:bg-accent'
          : 'inline-flex items-center gap-2 rounded-full border hairline px-5 py-3 text-sm transition-colors hover:border-fg'
      }
    >
      {children}
    </a>
  );
}
