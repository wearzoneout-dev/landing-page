import { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  slotLabel?: string;
  tintHex?: string;
  eager?: boolean;
  className?: string;
}

/**
 * Renders product/lifestyle imagery with object-fit: cover and lazy loading.
 * If the image file is not yet placed in /public/images/, renders a clean
 * garment silhouette fallback so the layout never breaks.
 */
export function SmartImage({
  src,
  alt,
  slotLabel,
  tintHex = '#232323',
  eager = false,
  className = '',
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={className}
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: '#151515',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px',
          textAlign: 'center',
          gap: '10px',
          backgroundImage:
            'radial-gradient(circle at 50% 35%, rgba(255,106,0,0.08), transparent 65%)',
        }}
      >
        <svg
          width="88"
          height="88"
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M32 16L16 26L10 44L24 48L26 36V84H74V36L76 48L90 44L84 26L68 16C64 22 57 25 50 25C43 25 36 22 32 16Z"
            fill={tintHex}
            stroke="#FF6A00"
            strokeWidth="2"
            strokeDasharray="4 2"
          />
          <text
            x="50"
            y="57"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="700"
            fontFamily="Anton, sans-serif"
            letterSpacing="1.5"
          >
            ZONE OUT
          </text>
        </svg>
        <span
          style={{
            fontSize: '0.72rem',
            color: '#A3A3A3',
            fontFamily: 'monospace',
          }}
        >
          {slotLabel || src.replace('/images/', '')}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={className}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
      }}
    />
  );
}
