import React from 'react';

export function MandalaLogo({ size = 40, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-label="Creative Flame mandala emblem"
    >
      <circle cx="32" cy="32" r="30" fill="#0d2428" stroke="#d9a441" strokeWidth="2" />
      <circle
        cx="32"
        cy="32"
        r="24"
        stroke="#f0c46c"
        strokeWidth="0.9"
        strokeDasharray="2.2 3.4"
        opacity="0.75"
      />
      <g stroke="#f0c46c" strokeWidth="1.2" opacity="0.85">
        <path d="M32 6 L34.5 13 L32 15 L29.5 13 Z" />
        <path d="M32 58 L34.5 51 L32 49 L29.5 51 Z" />
        <path d="M6 32 L13 29.5 L15 32 L13 34.5 Z" />
        <path d="M58 32 L51 29.5 L49 32 L51 34.5 Z" />
        <path d="M13.6 13.6 L19.8 16.5 L20.2 20.2 L16.5 19.8 Z" />
        <path d="M50.4 13.6 L44.2 16.5 L43.8 20.2 L47.5 19.8 Z" />
        <path d="M13.6 50.4 L19.8 47.5 L20.2 43.8 L16.5 44.2 Z" />
        <path d="M50.4 50.4 L44.2 47.5 L43.8 43.8 L47.5 44.2 Z" />
      </g>
      <path
        d="M32 16 C36.5 23.5 43 27.5 43 36 C43 42.6 38 47.5 32 47.5 C26 47.5 21 42.6 21 36 C21 29.5 25.5 25.5 27.5 22 C28.2 25 29.8 26.5 31 27 C30.5 22.8 31.2 18.8 32 16 Z"
        fill="#d9a441"
      />
      <path
        d="M32 27.5 C34.6 31.5 37.2 33.8 37.2 38.2 C37.2 41.8 34.8 44.3 32 44.3 C29.2 44.3 26.8 41.8 26.8 38.2 C26.8 34.2 29.6 31.2 32 27.5 Z"
        fill="#6e2135"
      />
      <circle cx="32" cy="39" r="2.6" fill="#f7efe1" />
    </svg>
  );
}

export function MandalaWatermark({ className = '' }) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g stroke="#d9a441" strokeWidth="0.9" opacity="0.22">
        <circle cx="200" cy="200" r="190" strokeDasharray="4 8" />
        <circle cx="200" cy="200" r="158" />
        <circle cx="200" cy="200" r="126" strokeDasharray="2 6" />
        <circle cx="200" cy="200" r="94" />
        <circle cx="200" cy="200" r="62" />
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = i * 22.5;
          return (
            <g key={i} transform={`rotate(${angle} 200 200)`}>
              <path d="M200 12 Q218 52 200 94 Q182 52 200 12 Z" />
              <circle cx="200" cy="40" r="4" fill="#d9a441" fillOpacity="0.35" />
              <circle cx="200" cy="110" r="2.5" fill="#f0c46c" fillOpacity="0.5" />
            </g>
          );
        })}
      </g>
    </svg>
  );
}
