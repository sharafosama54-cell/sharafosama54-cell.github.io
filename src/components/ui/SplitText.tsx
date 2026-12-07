import { Fragment } from 'react';
import { motion } from 'framer-motion';
import { EASE } from '../../lib/utils';

type Tag = 'h1' | 'h2' | 'h3' | 'p' | 'span';

interface SplitTextProps {
  text: string;
  as?: Tag;
  className?: string;
  delay?: number;
  stagger?: number;
  /** Animate when this becomes true instead of on scroll into view. */
  play?: boolean;
  id?: string;
}

/** Word-by-word masked reveal. Screen readers get the plain text. */
export function SplitText({
  text,
  as = 'span',
  className,
  delay = 0,
  stagger = 0.06,
  play,
  id,
}: SplitTextProps) {
  const Component = as;
  const words = text.split(' ');
  const controlled = play !== undefined;

  return (
    <Component className={className} id={id}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom rtl:pb-[0.35em] rtl:-mb-[0.35em]">
              <motion.span
                className="inline-block will-change-transform"
                initial={{ y: '105%' }}
                {...(controlled
                  ? { animate: play ? { y: '0%' } : { y: '105%' } }
                  : { whileInView: { y: '0%' }, viewport: { once: true, margin: '-40px' } })}
                transition={{ duration: 1.1, ease: EASE, delay: delay + i * stagger }}
              >
                {word}
              </motion.span>
            </span>
            {i < words.length - 1 && ' '}
          </Fragment>
        ))}
      </span>
    </Component>
  );
}
