import type { ReactNode } from 'react';
import { SplitText } from './SplitText';
import { Reveal } from './Reveal';

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  id: string;
  children?: ReactNode;
}

/** Swiss-grid section header: index + label on the left, statement title on the right. */
export function SectionHeader({ index, label, title, id, children }: SectionHeaderProps) {
  return (
    <header className="grid grid-cols-12 gap-x-6 gap-y-6 border-t hairline pt-6 md:pt-8">
      <Reveal className="col-span-12 flex items-baseline gap-4 md:col-span-3" y={12}>
        <span className="font-mono text-xs text-accent">{index}</span>
        <span className="eyebrow">{label}</span>
      </Reveal>
      <div className="col-span-12 md:col-span-9">
        <SplitText
          as="h2"
          id={id}
          text={title}
          className="max-w-[18ch] font-display text-[clamp(2.25rem,5.6vw,5.25rem)] font-medium leading-[0.98] tracking-[-0.035em]"
        />
        {children && (
          <Reveal delay={0.15} className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            {children}
          </Reveal>
        )}
      </div>
    </header>
  );
}
