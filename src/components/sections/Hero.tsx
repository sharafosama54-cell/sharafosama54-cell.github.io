import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { useContent } from '../../content';
import { useLang } from '../../i18n/LangContext';
import { HelixField } from '../visuals/HelixField';
import { Portrait } from '../visuals/Portrait';
import { SplitText } from '../ui/SplitText';
import { Button } from '../ui/Button';
import { EASE } from '../../lib/utils';

export function Hero({ ready }: { ready: boolean }) {
  const { t, dir, alt } = useLang();
  const { site, skills } = useContent();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const nameY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const fadeIn = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    transition: { duration: 1, ease: EASE, delay },
  });

  const year = new Date().getFullYear();
  const meta = [site.location, site.availability].filter(Boolean) as string[];

  return (
    <section
      id="top"
      ref={ref}
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-16"
    >
      <HelixField className="absolute inset-0 h-full w-full" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_30%,rgb(var(--bg))_85%)]"
      />

      <motion.div style={{ opacity: fade }} className="frame relative flex flex-1 flex-col">
        {/* Meta row */}
        <div className="grid grid-cols-12 gap-x-6 border-b hairline py-5">
          <motion.p {...fadeIn(0.1)} className="eyebrow col-span-6 md:col-span-3">
            {t.portfolio} — {year}
          </motion.p>
          <motion.p {...fadeIn(0.15)} className="eyebrow col-span-6 text-end md:col-span-3 md:text-start">
            {site.nickname} ·{' '}
            <span lang={alt.lang} dir={alt.dir} className="normal-case tracking-normal">
              {site.nicknameArabic}
            </span>
          </motion.p>
          <motion.p {...fadeIn(0.2)} className="eyebrow col-span-6 hidden md:block">
            {site.role}
          </motion.p>
        </div>

        {/* Name + portrait */}
        <div className="relative grid flex-1 grid-cols-12 items-end gap-x-6 pb-8 pt-10 md:pt-14">
          <motion.div style={{ y: nameY }} className="col-span-12 lg:col-span-9">
            <h1
              id="hero-title"
              className="font-display text-[clamp(3.6rem,15vw,14.5rem)] font-medium leading-[0.9] tracking-[-0.055em]"
            >
              <SplitText text={site.firstName} play={ready} delay={0.1} className="block" />
              <span className="block text-muted">
                <SplitText text={site.lastName} play={ready} delay={0.22} />
              </span>
            </h1>
            <motion.p
              {...fadeIn(0.5)}
              lang={alt.lang}
              dir={alt.dir}
              style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}
              className="mt-4 font-sans text-lg text-muted md:text-xl"
            >
              {site.nameArabic}
            </motion.p>
          </motion.div>

          <motion.div
            style={{ y: portraitY }}
            className="col-span-4 col-start-9 row-start-1 mb-4 self-start sm:col-span-3 sm:col-start-10 lg:col-span-3 lg:col-start-10 lg:row-start-auto lg:mb-0 lg:self-end"
          >
            <motion.div
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              animate={ready ? { clipPath: 'inset(0% 0 0 0)' } : { clipPath: 'inset(100% 0 0 0)' }}
              transition={{ duration: 1.3, ease: EASE, delay: 0.35 }}
            >
              <Portrait className="aspect-[3/4] w-full overflow-hidden border hairline" />
            </motion.div>
          </motion.div>
        </div>

        {/* Tagline + intro + CTAs */}
        <div className="grid grid-cols-12 gap-x-6 gap-y-8 border-t hairline pb-8 pt-8 md:pb-10">
          <motion.p
            {...fadeIn(0.6)}
            className="col-span-12 max-w-[22ch] font-display text-2xl font-medium leading-tight tracking-[-0.02em] md:col-span-5 md:text-3xl"
          >
            {site.tagline}
          </motion.p>
          <div className="col-span-12 md:col-span-6 md:col-start-7">
            <motion.p {...fadeIn(0.7)} className="max-w-xl text-base leading-relaxed text-muted md:text-lg">
              {site.intro}
            </motion.p>
            <motion.div {...fadeIn(0.8)} className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="#work" icon={<ArrowDownRight size={16} strokeWidth={1.5} className="rtl:-scale-x-100" />}>
                {t.exploreWork}
              </Button>
              <Button
                href="#contact"
                variant="ghost"
                icon={<ArrowRight size={16} strokeWidth={1.5} className="rtl:-scale-x-100" />}
              >
                {t.contactMe}
              </Button>
              {meta.length > 0 && (
                <span className="ms-1 flex items-center gap-2 text-xs text-muted">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                  {meta.join(' · ')}
                </span>
              )}
            </motion.div>
          </div>
        </div>

        {/* Disciplines marquee — compact, contained in the page frame */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="relative mb-6 overflow-hidden border-y hairline py-2.5 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
          aria-label={t.disciplines}
        >
          <ul className="sr-only">
            {skills.map((s) => (
              <li key={s.id}>{s.title}</li>
            ))}
          </ul>
          <div aria-hidden="true" dir="ltr" className="flex w-max animate-marquee">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {[...skills, ...skills].map((s, i) => (
                  <span
                    key={`${copy}-${i}`}
                    dir={dir}
                    className="flex items-center gap-5 pe-5 font-display text-xs uppercase tracking-[0.14em] text-muted md:text-sm"
                  >
                    {s.title}
                    <span className="h-1 w-1 rotate-45 bg-accent" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
