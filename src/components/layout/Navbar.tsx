import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { sections, useContent } from '../../content';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useTheme } from '../../hooks/useTheme';
import { useScrollLock } from '../../hooks/useScrollLock';
import { useLang } from '../../i18n/LangContext';
import { cn, EASE, pad } from '../../lib/utils';

const ids = sections.map((s) => s.id);

export function Navbar({ ready }: { ready: boolean }) {
  const { theme, toggle } = useTheme();
  const { t, alt, toggle: toggleLang } = useLang();
  const { site } = useContent();
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useScrollLock(open);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 400 && y > prev && !open);
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={ready ? { y: hidden ? -90 : 0, opacity: 1 } : { y: -80, opacity: 0 }}
        transition={{ duration: 0.8, ease: EASE }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500',
          scrolled && !open ? 'border-b hairline bg-bg/70 backdrop-blur-xl' : 'border-b border-transparent',
        )}
      >
        <nav aria-label="Primary" className="frame flex h-16 items-center justify-between gap-6">
          <a href="#top" className="group flex items-baseline gap-2" aria-label={`${site.shortName} — ${t.home}`}>
            <span className="font-display text-[15px] font-semibold tracking-tight">{site.firstName}</span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors group-hover:text-fg sm:inline">
              {site.nickname}
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={active === s.id ? 'true' : undefined}
                  className={cn(
                    'relative flex items-baseline gap-1.5 px-3 py-2 text-[13px] transition-colors duration-300',
                    active === s.id ? 'text-fg' : 'text-muted hover:text-fg',
                  )}
                >
                  <span className="font-mono text-[9px] text-muted/70">{pad(i + 1)}</span>
                  {t.nav[s.id]}
                  {active === s.id && (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={t.switchLang}
              title={t.switchLang}
              lang={alt.lang}
              className="grid h-10 min-w-10 place-items-center rounded-full border hairline px-3 text-[12px] font-semibold text-muted transition-colors hover:border-fg/40 hover:text-fg"
            >
              {t.langShort}
            </button>

            <button
              type="button"
              onClick={toggle}
              aria-label={theme === 'dark' ? t.toLight : t.toDark}
              className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-full border hairline text-muted transition-colors hover:text-fg"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ y: 16, opacity: 0, rotate: -45 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  exit={{ y: -16, opacity: 0, rotate: 45 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  {theme === 'dark' ? <Sun size={15} strokeWidth={1.5} /> : <Moon size={15} strokeWidth={1.5} />}
                </motion.span>
              </AnimatePresence>
            </button>

            <a
              href="#contact"
              className="hidden rounded-full bg-fg px-4 py-2.5 text-[13px] font-medium text-bg transition-colors duration-300 hover:bg-accent sm:inline-block"
            >
              {t.letsTalk}
            </a>

            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.closeMenu : t.openMenu}
              className="relative grid h-10 w-10 place-items-center rounded-full border hairline lg:hidden"
            >
              <span
                className={cn(
                  'absolute h-px w-4 bg-fg transition-transform duration-500 ease-expo',
                  open ? 'rotate-45' : '-translate-y-[3px]',
                )}
              />
              <span
                className={cn(
                  'absolute h-px w-4 bg-fg transition-transform duration-500 ease-expo',
                  open ? '-rotate-45' : 'translate-y-[3px]',
                )}
              />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-bg pt-16 lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <ul className="frame flex flex-1 flex-col justify-center gap-1">
              {sections.map((s, i) => (
                <li key={s.id} className="overflow-hidden border-b hairline">
                  <motion.a
                    href={`#${s.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 py-3 font-display text-[clamp(2rem,9vw,3.5rem)] font-medium tracking-[-0.03em]"
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.05 }}
                  >
                    <span className="font-mono text-xs text-accent">{pad(i + 1)}</span>
                    {t.nav[s.id]}
                  </motion.a>
                </li>
              ))}
            </ul>
            <div className="frame flex items-center justify-between pb-8 pt-4">
              <span className="eyebrow">{site.shortName}</span>
              <span className="eyebrow" lang={alt.lang} dir={alt.dir}>
                {site.nameArabic}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
