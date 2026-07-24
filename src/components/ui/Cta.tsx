'use client';

import type { ComponentProps, ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { Magnetic } from '@/components/motion/Magnetic';
import { ArrowRight } from './icons';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'secondary' | 'ghost';

interface CommonProps {
  readonly children: ReactNode;
  readonly variant?: Variant;
  readonly className?: string;
  readonly magnetic?: boolean;
  readonly showArrow?: boolean;
  readonly ariaLabel?: string;
}

type CtaProps =
  | (CommonProps & { readonly href: ComponentProps<typeof Link>['href'] })
  | (CommonProps & {
      readonly href?: undefined;
      readonly onClick?: () => void;
      readonly type?: 'button' | 'submit';
      readonly disabled?: boolean;
    });

const variants: Record<Variant, string> = {
  primary: 'accent-bg text-paper hover:brightness-110 px-6 py-3.5',
  secondary: 'border border-ink/25 text-ink hover:border-ink/60 px-6 py-3.5',
  ghost: 'px-0 py-1',
};

const shell =
  'relative inline-flex items-center justify-center rounded-full font-mono text-xs uppercase tracking-macro transition-all duration-300 focus-visible:outline-offset-4 disabled:opacity-50';

function Body({
  children,
  showArrow,
  variant,
}: {
  readonly children: ReactNode;
  readonly showArrow: boolean;
  readonly variant: Variant;
}) {
  return (
    <span className="group inline-flex items-center gap-2.5">
      <span className={cn(variant === 'ghost' && 'relative')}>
        {children}
        {variant === 'ghost' && (
          <span
            aria-hidden
            className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-entrance group-hover:origin-left group-hover:scale-x-100"
          />
        )}
      </span>
      {showArrow && (
        <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-entrance group-hover:translate-x-1" />
      )}
    </span>
  );
}

export function Cta(props: CtaProps) {
  const variant = props.variant ?? 'primary';
  const magnetic = props.magnetic ?? true;
  const showArrow = props.showArrow ?? variant !== 'ghost';
  const classes = cn(shell, variants[variant], props.className);
  const content = (
    <Body variant={variant} showArrow={showArrow}>
      {props.children}
    </Body>
  );

  const element =
    props.href !== undefined ? (
      <Link href={props.href} className={classes} aria-label={props.ariaLabel}>
        {content}
      </Link>
    ) : (
      <button
        type={props.type ?? 'button'}
        onClick={props.onClick}
        disabled={props.disabled}
        aria-label={props.ariaLabel}
        className={classes}
      >
        {content}
      </button>
    );

  if (magnetic && variant !== 'ghost') {
    return <Magnetic strength={0.25}>{element}</Magnetic>;
  }
  return element;
}
