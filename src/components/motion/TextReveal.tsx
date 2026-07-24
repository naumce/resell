'use client';

import { Fragment, type ElementType } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ease } from '@/lib/motion';
import { cn } from '@/lib/cn';

interface TextRevealProps {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
}

/**
 * Word-by-word masked rise, the signature editorial reveal.
 * Each word sits in an overflow-clipped box and rises into place.
 * Under reduced motion the text renders plainly.
 */
export function TextReveal({
  text,
  as: Tag = 'span',
  className,
  delay = 0,
  stagger = 0.055,
  once = true,
}: TextRevealProps) {
  const reduce = useReducedMotion();
  const words = text.split(' ');

  if (reduce) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span
            aria-hidden
            className="inline-flex overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom"
          >
            <motion.span
              className="inline-block will-change-transform"
              initial={{ y: '115%' }}
              whileInView={{ y: 0 }}
              viewport={{ once, amount: 0.5 }}
              transition={{ duration: 0.9, ease: ease.entrance, delay: delay + i * stagger }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  );
}
