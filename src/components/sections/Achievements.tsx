import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  BookOpen,
  Clock,
  Eye,
  ExternalLink,
  FlaskConical,
  GraduationCap,
  HeartPulse,
  Megaphone,
  Monitor,
  PenTool,
  X,
  type LucideIcon,
} from 'lucide-react';
import { useContent, type Achievement, type AchievementIcon, type AchievementKind } from '../../content';
import { useLang } from '../../i18n/LangContext';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { EmptyState } from '../ui/EmptyState';
import { useScrollLock } from '../../hooks/useScrollLock';
import { EASE, pad } from '../../lib/utils';

const subjectIcon: Record<AchievementIcon, LucideIcon> = {
  design: PenTool,
  science: FlaskConical,
  computer: Monitor,
  health: HeartPulse,
  education: GraduationCap,
  marketing: Megaphone,
};

const kindIcon: Record<AchievementKind, LucideIcon> = {
  certificate: BadgeCheck,
  course: BookOpen,
  award: Award,
  participation: FlaskConical,
};

export function Achievements() {
  const { t } = useLang();
  const { achievements } = useContent();
  const [open, setOpen] = useState<Achievement | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const show = (a: Achievement) => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setOpen(a);
  };
  const close = () => {
    setOpen(null);
    lastFocus.current?.focus({ preventScroll: true });
  };

  return (
    <section id="recognition" aria-labelledby="recognition-title" className="frame pt-28 md:pt-40">
      <SectionHeader index="05" label={t.recognition.label} title={t.recognition.title} id="recognition-title">
        {t.recognition.intro}
      </SectionHeader>

      {achievements.length === 0 ? (
        <EmptyState className="mt-14">{t.recognition.empty}</EmptyState>
      ) : (
        <ul className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
          {achievements.map((a, i) => (
            <Reveal as="li" key={`${a.sortDate}-${i}`} delay={(i % 3) * 0.08} className="h-full">
              <AchievementCard item={a} index={i} onShow={() => show(a)} />
            </Reveal>
          ))}
        </ul>
      )}

      <CertificateViewer item={open} onClose={close} />
    </section>
  );
}

function AchievementCard({ item, index, onShow }: { item: Achievement; index: number; onShow: () => void }) {
  const { t } = useLang();
  const Icon = item.icon ? subjectIcon[item.icon] : kindIcon[item.kind];
  const KindIcon = kindIcon[item.kind];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden border hairline bg-surface/40 p-6 transition-colors duration-500 hover:border-fg/30">
      {/* Accent rule that draws in on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-700 ease-expo group-hover:scale-x-100 rtl:origin-right"
      />

      <div className="flex items-start justify-between gap-4">
        <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-xl border hairline bg-bg/60 text-accent transition-colors duration-500 group-hover:border-accent/50">
          <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <div className="flex flex-col items-end gap-1.5 text-end">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-fg/[0.06] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-fg/80">
            <KindIcon size={11} strokeWidth={1.75} aria-hidden="true" />
            {t.achievementKind[item.kind]}
          </span>
          <span className="font-mono text-[10px] text-muted">{pad(index + 1)}</span>
        </div>
      </div>

      <h3 className="mt-6 font-display text-xl font-medium leading-snug tracking-[-0.015em]">{item.title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.issuer}</p>

      {(item.date || item.hours) && (
        <dl className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-fg/70">
          {item.date && (
            <div>
              <dt className="sr-only">Date</dt>
              <dd>{item.date}</dd>
            </div>
          )}
          {item.hours && (
            <div className="inline-flex items-center gap-1.5">
              <dt className="sr-only">Hours</dt>
              <Clock size={11} strokeWidth={1.5} aria-hidden="true" className="text-muted" />
              <dd>{item.hours}</dd>
            </div>
          )}
        </dl>
      )}

      {item.note && <p className="mt-4 text-sm leading-relaxed text-muted">{item.note}</p>}

      {(item.image || item.url) && (
        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center gap-4 border-t hairline pt-5">
          {item.image && (
            <button
              type="button"
              onClick={onShow}
              className="inline-flex items-center gap-2 rounded-full border hairline px-4 py-2 text-sm font-medium transition-colors duration-300 hover:border-fg hover:bg-fg hover:text-bg"
            >
              <Eye size={14} strokeWidth={1.5} aria-hidden="true" />
              {t.recognition.show}
            </button>
          )}
          {item.url && (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-accent"
            >
              {t.recognition.verify}
              <ExternalLink size={13} strokeWidth={1.5} aria-hidden="true" />
            </a>
          )}
          </div>
        </div>
      )}
    </article>
  );
}

function CertificateViewer({ item, onClose }: { item: Achievement | null; onClose: () => void }) {
  const { t } = useLang();
  const closeRef = useRef<HTMLButtonElement>(null);
  useScrollLock(Boolean(item));

  useEffect(() => {
    if (!item) return;
    const timer = window.setTimeout(() => closeRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item?.image && (
        <motion.div
          key="certificate-viewer"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          className="fixed inset-0 z-[75] flex flex-col items-center justify-center p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label={t.recognition.closeCert}
            onClick={onClose}
            className="absolute inset-0 bg-bg/85 backdrop-blur-md"
          />
          <div className="relative mb-4 flex w-full max-w-5xl items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="truncate font-display text-lg font-medium">{item.title}</p>
              <p className="truncate text-sm text-muted">{item.issuer}</p>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border hairline bg-bg px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent"
            >
              <X size={15} strokeWidth={1.5} aria-hidden="true" />
              {t.recognition.hide}
            </button>
          </div>
          <motion.img
            src={item.image}
            alt={`${item.title} — ${item.issuer}`}
            className="relative max-h-[78svh] w-auto max-w-full border hairline object-contain shadow-2xl"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.6, ease: EASE }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
