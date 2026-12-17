import { MouseEvent, ReactNode } from 'react';

export type HoverIconType = 'arrow' | 'cart' | 'whatsapp' | 'none';

interface RippleButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'md' | 'sm';
  href?: string;
  external?: boolean;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  className?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
  hoverIcon?: HoverIconType;
}

function HoverGlyph({ type }: { type: Exclude<HoverIconType, 'none'> }) {
  if (type === 'whatsapp') {
    return (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    );
  }

  if (type === 'cart') {
    return (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
    );
  }

  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export function RippleButton({
  children,
  variant = 'primary',
  size = 'md',
  href,
  external = false,
  onClick,
  className = '',
  type = 'button',
  ariaLabel,
  hoverIcon,
}: RippleButtonProps) {
  const resolvedIcon: HoverIconType =
    hoverIcon ?? (href?.includes('wa.me') ? 'whatsapp' : 'arrow');

  const triggerRipple = (e: MouseEvent<HTMLElement>) => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (!prefersReduced) {
      const target = e.currentTarget;
      const rect = target.getBoundingClientRect();
      const sizePx = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'btn-ripple';
      ripple.style.width = `${sizePx}px`;
      ripple.style.height = `${sizePx}px`;
      ripple.style.left = `${e.clientX - rect.left - sizePx / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - sizePx / 2}px`;
      target.appendChild(ripple);
      window.setTimeout(() => ripple.remove(), 550);
    }
    onClick?.(e);
  };

  const classes = `btn btn--${variant} ${size === 'sm' ? 'btn--sm' : ''} ${className}`.trim();

  const innerContent = (
    <>
      <span className="btn__label">{children}</span>
      {resolvedIcon !== 'none' && (
        <span className="btn__hover-icon" aria-hidden="true">
          <HoverGlyph type={resolvedIcon} />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        onClick={triggerRipple}
        aria-label={ariaLabel}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={triggerRipple}
      aria-label={ariaLabel}
    >
      {innerContent}
    </button>
  );
}
