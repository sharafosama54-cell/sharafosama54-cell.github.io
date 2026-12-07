import { useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { Code2, Dna, Lightbulb, Megaphone, PenTool, Workflow, type LucideIcon } from 'lucide-react';
import { useContent, type SkillGroup, type SkillIcon } from '../../content';
import { useLang } from '../../i18n/LangContext';
import { SectionHeader } from '../ui/SectionHeader';
import { EASE, pad } from '../../lib/utils';

const icons: Record<SkillIcon, LucideIcon> = {
  dna: Dna,
  code: Code2,
  pen: PenTool,
  megaphone: Megaphone,
  workflow: Workflow,
  lightbulb: Lightbulb,
};

export function Skills() {
  const { t } = useLang();
  const { skills } = useContent();
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="frame pt-28 md:pt-40">
      <SectionHeader index="02" label={t.skills.label} title={t.skills.title} id="expertise-title">
        {t.skills.intro}
      </SectionHeader>

      <ul className="mt-14 grid grid-cols-1 border-s border-t hairline sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
        {skills.map((group, i) => (
          <SkillCard key={group.id} group={group} index={i} focusLabel={t.skills.focus} />
        ))}
      </ul>
    </section>
  );
}

function SkillCard({ group, index, focusLabel }: { group: SkillGroup; index: number; focusLabel: string }) {
  const Icon = icons[group.icon];
  const [pos, setPos] = useState({ x: 50, y: 50 });

  const onMove = (e: MouseEvent<HTMLLIElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };

  return (
    <motion.li
      onMouseMove={onMove}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease: EASE, delay: (index % 3) * 0.08 }}
      className="group relative flex min-h-[340px] flex-col overflow-hidden border-b border-e hairline p-6 md:p-8"
    >
      {/* Pointer spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(420px circle at ${pos.x}% ${pos.y}%, rgb(var(--fg) / 0.06), transparent 60%)`,
        }}
      />

      <div className="relative flex items-start justify-between">
        <span className="font-mono text-xs text-muted">{pad(index + 1)}</span>
        <span className="relative grid h-14 w-14 place-items-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-dashed border-fg/20 transition-colors duration-500 group-hover:animate-spin-slow group-hover:border-accent/60"
          />
          <Icon
            size={22}
            strokeWidth={1.25}
            className="text-fg transition-[color,transform] duration-500 ease-expo group-hover:scale-110 group-hover:text-accent"
            aria-hidden="true"
          />
        </span>
      </div>

      <h3 className="relative mt-10 font-display text-2xl font-medium tracking-[-0.02em] md:text-[28px]">
        {group.title}
      </h3>
      <p className="relative mt-3 text-sm leading-relaxed text-muted">{group.description}</p>

      <div className="relative mt-auto pt-8">
        <p className="eyebrow mb-3 !text-[10px]">{focusLabel}</p>
        <ul className="flex flex-wrap gap-1.5">
          {group.focus.map((f) => (
            <li
              key={f}
              className="rounded-full bg-fg/[0.05] px-3 py-1 text-xs text-fg/80 transition-colors duration-300 group-hover:bg-fg/[0.08]"
            >
              {f}
            </li>
          ))}
        </ul>
      </div>

      <span
        aria-hidden="true"
        className="absolute bottom-0 start-0 h-[2px] w-full origin-left rtl:origin-right scale-x-0 bg-accent transition-transform duration-700 ease-expo group-hover:scale-x-100"
      />
    </motion.li>
  );
}
