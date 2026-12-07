import type { ReactNode } from 'react';
import { isDev } from '../../lib/utils';

/** A reminder that is visible only during `npm run dev`, never on the published site. */
export function DevNote({ children }: { children: ReactNode }) {
  if (!isDev) return null;
  return (
    <span className="inline-flex items-center gap-2 rounded border border-dashed border-accent/50 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-accent">
      dev · {children}
    </span>
  );
}
