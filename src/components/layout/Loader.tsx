import { useEffect, useState } from 'react';
import { AnimatePresence, animate, motion, useReducedMotion } from 'framer-motion';
import { useContent } from '../../content';
import { useLang } from '../../i18n/LangContext';
import { EASE } from '../../lib/utils';
import { useScrollLock } from '../../hooks/useScrollLock';

/** Opening curtain: a counter and the name, then the curtain lifts to reveal the hero. */
export function Loader({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const { site } = useContent();
  const { t, alt } = useLang();
  const [visible, setVisible] = useState(true);
  const [count, setCount] = useState(0);
  useScrollLock(visible);

  useEffect(() => {
    if (reduce) {
      const t = window.setTimeout(() => {
        setVisible(false);
        onDone();
      }, 250);
      return () => window.clearTimeout(t);
    }
    let timeout = 0;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      setCount(100);
      setVisible(false);
      onDone();
    };
    const controls = animate(0, 100, {
      duration: 1.6,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        timeout = window.setTimeout(finish, 250);
      },
    });
    // Safety net: never keep the site behind the curtain (e.g. throttled background tabs).
    const fallback = window.setTimeout(finish, 3200);
    return () => {
      controls.stop();
      window.clearTimeout(timeout);
      window.clearTimeout(fallback);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          role="status"
          aria-label={t.loading}
          className="fixed inset-0 z-[80] flex flex-col justify-between bg-bg p-5 sm:p-8 lg:p-12"
          exit={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 1, ease: EASE }}
        >
          <div className="flex items-start justify-between">
            <span className="eyebrow">{site.nickname}</span>
            <span className="eyebrow" lang={alt.lang} dir={alt.dir}>
              {site.nicknameArabic}
            </span>
          </div>

          <div className="overflow-hidden rtl:pb-[0.35em]">
            <motion.p
              className="font-display text-[clamp(2.5rem,9vw,8rem)] font-medium leading-none tracking-[-0.04em]"
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 1, ease: EASE, delay: 0.1 }}
            >
              {site.shortName}
            </motion.p>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div className="h-px flex-1 bg-fg/10">
              <div
                className="h-px origin-left bg-accent"
                style={{ transform: `scaleX(${count / 100})` }}
              />
            </div>
            <span className="font-mono text-sm tabular-nums text-muted">
              {String(count).padStart(3, '0')}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
