import { MouseEvent, ReactNode } from 'react';

export type HoverIconType = 'arrow' | 'back' | 'cart' | 'whatsapp' | 'none';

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
  disabled?: boolean;
}

function HoverGlyph({ type }: { type: Exclude<HoverIconType, 'none'> }) {
  if (type === 'whatsapp') {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.14c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.37c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.55-3.7 8.24-8.23 8.24zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.41-.56-.42h-.48c-.17 0-.44.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.13.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29z" />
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

  if (type === 'back') {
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
        <path d="M19 12H5" />
        <path d="m12 19-7-7 7-7" />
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
  disabled = false,
}: RippleButtonProps) {
  const resolvedIcon: HoverIconType =
    hoverIcon ?? (href?.includes('wa.me') ? 'whatsapp' : 'arrow');

  const triggerRipple = (e: MouseEvent<HTMLElement>) => {
    if (disabled) return;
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
      {resolvedIcon === 'back' && (
        <span className="btn__hover-icon btn__hover-icon--left" aria-hidden="true">
          <HoverGlyph type="back" />
        </span>
      )}
      <span className="btn__label">{children}</span>
      {resolvedIcon !== 'none' && resolvedIcon !== 'back' && (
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
      disabled={disabled}
      className={classes}
      onClick={triggerRipple}
      aria-label={ariaLabel}
    >
      {innerContent}
    </button>
  );
}
