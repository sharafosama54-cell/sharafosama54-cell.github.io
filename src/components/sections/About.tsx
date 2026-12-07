import { useContent } from '../../content';
import { useLang } from '../../i18n/LangContext';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { pad } from '../../lib/utils';

export function About() {
  const { t } = useLang();
  const { about, values } = useContent();
  return (
    <section id="about" aria-labelledby="about-title" className="frame pt-28 md:pt-40">
      <SectionHeader index="01" label={t.about.label} title={t.about.title} id="about-title" />

      <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-14 md:mt-20">
        <Reveal className="col-span-12 md:col-span-9 md:col-start-4">
          <p className="font-display text-[clamp(1.5rem,2.8vw,2.5rem)] font-normal leading-[1.2] tracking-[-0.02em]">
            {about.statement}
          </p>
        </Reveal>

        <div className="col-span-12 grid grid-cols-1 gap-8 md:col-span-9 md:col-start-4 md:grid-cols-2">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p className="text-base leading-relaxed text-muted md:text-[17px]">{p}</p>
            </Reveal>
          ))}
        </div>

        {/* Vision */}
        <Reveal className="col-span-12 md:col-span-3">
          <p className="eyebrow">{t.about.vision}</p>
        </Reveal>
        <Reveal className="col-span-12 border-s-2 border-accent ps-6 md:col-span-9" delay={0.05}>
          <p className="max-w-3xl text-xl leading-snug md:text-2xl">{about.vision}</p>
        </Reveal>

        {/* Interests */}
        <Reveal className="col-span-12 md:col-span-3">
          <p className="eyebrow">{t.about.interests}</p>
        </Reveal>
        <div className="col-span-12 md:col-span-9">
          <ul className="flex flex-wrap gap-2">
            {about.interests.map((interest, i) => (
              <Reveal
                as="li"
                key={interest}
                delay={i * 0.04}
                y={12}
                className="rounded-full border hairline px-4 py-2 text-sm text-fg/90 transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                {interest}
              </Reveal>
            ))}
          </ul>
        </div>

        {/* Values */}
        <Reveal className="col-span-12 md:col-span-3">
          <p className="eyebrow">{t.about.values}</p>
        </Reveal>
        <ol className="col-span-12 grid grid-cols-1 border-t hairline sm:grid-cols-2 md:col-span-9 xl:grid-cols-4">
          {values.map((v, i) => (
            <Reveal
              as="li"
              key={v.title}
              delay={i * 0.08}
              className="group border-b hairline py-6 sm:pe-6 xl:border-b-0 xl:border-e xl:px-6 xl:first:ps-0 xl:last:border-e-0"
            >
              <span className="font-mono text-xs text-muted transition-colors group-hover:text-accent">
                {pad(i + 1)}
              </span>
              <h3 className="mt-6 font-display text-2xl font-medium tracking-tight">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{v.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
