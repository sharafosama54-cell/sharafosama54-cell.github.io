import { useRef, type ReactNode, type MouseEvent, type RefObject } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { cn } from '../../lib/utils';

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'solid' | 'ghost';
  type?: 'button' | 'submit';
  disabled?: boolean;
  external?: boolean;
  className?: string;
  icon?: ReactNode;
  cursorLabel?: string;
}

/** Pill button with a gentle magnetic pull and a sliding fill on hover. */
export function Button({
  children,
  href,
  onClick,
  variant = 'solid',
  type = 'button',
  disabled,
  external,
  className,
  icon,
  cursorLabel,
}: ButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });

  const onMove = (e: MouseEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  const classes = cn(
    'group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-6 py-3.5 text-sm font-medium tracking-tight transition-colors duration-500',
    variant === 'solid'
      ? 'bg-fg text-bg'
      : 'border border-fg/20 text-fg hover:border-fg/60',
    disabled && 'pointer-events-none opacity-50',
    className,
  );

  const inner = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          'absolute inset-0 translate-y-full rounded-full transition-transform duration-500 ease-expo group-hover:translate-y-0',
          variant === 'solid' ? 'bg-accent' : 'bg-fg',
        )}
      />
      <span
        className={cn(
          'relative z-10 transition-colors duration-500',
          variant === 'ghost' && 'group-hover:text-bg',
        )}
      >
        {children}
      </span>
      {icon && (
        <span
          className={cn(
            'relative z-10 transition-[color,transform] duration-500 ease-expo group-hover:translate-x-0.5',
            variant === 'ghost' && 'group-hover:text-bg',
          )}
        >
          {icon}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <motion.a
        ref={ref as RefObject<HTMLAnchorElement>}
        href={href}
        style={{ x, y }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={classes}
        data-cursor={cursorLabel}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{ x, y }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={classes}
      data-cursor={cursorLabel}
    >
      {inner}
    </motion.button>
  );
}
