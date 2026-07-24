'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ease, duration, inView } from '@/lib/motion';
import { cn } from '@/lib/cn';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/** Fade + rise on scroll into view. Renders statically when reduced motion is requested. */
export function Reveal({ children, className, delay = 0, y = 28 }: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: duration.slow, ease: ease.entrance, delay }}
    >
      {children}
    </motion.div>
  );
}
