import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { Reveal } from './Reveal';

export function EmptyState({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Reveal className={cn('flex items-center gap-4 border border-dashed border-fg/15 p-8 text-muted', className)}>
      <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-accent motion-reduce:animate-none" />
      <p>{children}</p>
    </Reveal>
  );
}
