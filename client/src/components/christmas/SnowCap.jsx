import React, { useId } from 'react';
import { CHRISTMAS_THEME_ENABLED } from './christmasConfig';

// Three distinct smooth organic snowdrift silhouettes that curve softly over rounded card corners.
const DRIFT_PATHS = [
  // Variant 0: Gentle twin-mound drift with soft corner drapes
  'M0,22 C0,14 4,8 12,7 C24,6 34,9 48,7 C66,4 82,3 102,6 C122,9 144,3 166,4 C188,5 204,8 220,7 C236,6 250,4 268,6 C284,8 296,11 300,22 L300,24 C295,18 286,14 274,14 C258,14 246,18 232,17 C216,16 202,13 184,14 C166,15 152,18 134,16 C116,14 98,12 78,15 C60,17 44,14 26,14 C13,14 5,18 0,24 Z',
  // Variant 1: Higher left peak settling smoothly toward the right
  'M0,22 C0,13 6,7 16,6 C32,4 48,2 68,5 C86,8 106,10 128,7 C148,4 170,6 192,8 C214,10 232,4 252,4 C270,4 288,7 296,12 C299,15 300,19 300,22 L300,24 C294,17 284,14 270,15 C252,16 236,18 218,16 C198,14 178,13 158,16 C138,18 120,15 100,14 C80,13 64,18 44,16 C28,14 12,15 0,24 Z',
  // Variant 2: Balanced cozy pillow drift with scalloped lower melt lip
  'M0,22 C0,15 5,8 15,7 C28,5 42,8 58,6 C76,3 94,2 114,5 C132,8 148,9 168,5 C188,2 208,3 228,6 C246,9 266,5 282,6 C293,7 299,12 300,22 L300,24 C294,18 282,15 268,16 C252,17 238,14 220,15 C202,16 186,18 168,16 C148,14 130,13 110,16 C92,18 76,14 58,15 C40,16 24,14 10,16 C4,17 1,20 0,24 Z',
];

const SIZE_CONFIG = {
  lg: { height: 22, topClass: 'xmas-snowcap-lg' },
  md: { height: 16, topClass: 'xmas-snowcap-md' },
  sm: { height: 11, topClass: 'xmas-snowcap-sm' },
};

/**
 * Plush SVG snowdrift cap resting along the top edge of cards & panels.
 * Inspired by piled winter snow wrapping softly over rounded card corners.
 * Automatically hidden when CHRISTMAS_THEME_ENABLED is false.
 */
const SnowCap = ({ variant = 0, size = 'md', className = '' }) => {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');

  if (!CHRISTMAS_THEME_ENABLED) return null;

  // Full-width repeating snowbank horizon for section dividers
  if (size === 'bank') {
    const patternId = `xmas-bank-${uid}`;
    const gradId = `xmas-bank-grad-${uid}`;
    return (
      <div
        className={`xmas-snowbank pointer-events-none select-none ${className}`}
        aria-hidden="true"
      >
        <svg
          className="xmas-snowbank-svg"
          width="100%"
          height="20"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--xmas-snow-top, #ffffff)" />
              <stop offset="68%" stopColor="var(--xmas-snow-mid, #f2f6fb)" />
              <stop offset="100%" stopColor="var(--xmas-snow-shade, #cfdae8)" />
            </linearGradient>
            <pattern id={patternId} width="260" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M0,12 C18,6 34,11 54,7 C78,2 104,10 130,6 C158,2 184,9 212,6 C234,3 248,9 260,12 L260,20 L0,20 Z"
                fill={`url(#${gradId})`}
              />
            </pattern>
          </defs>
          <rect width="100%" height="20" fill={`url(#${patternId})`} />
        </svg>
      </div>
    );
  }

  const cfg = SIZE_CONFIG[size] || SIZE_CONFIG.md;
  const path = DRIFT_PATHS[Math.abs(variant) % DRIFT_PATHS.length];
  const gradId = `xmas-cap-grad-${uid}`;

  return (
    <div
      className={`xmas-snowcap ${cfg.topClass} pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        width="100%"
        height={cfg.height}
        viewBox="0 0 300 24"
        preserveAspectRatio="none"
        className="xmas-snowcap-svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--xmas-snow-top, #ffffff)" />
            <stop offset="62%" stopColor="var(--xmas-snow-mid, #f4f7fb)" />
            <stop offset="100%" stopColor="var(--xmas-snow-shade, #cedae8)" />
          </linearGradient>
        </defs>
        <path
          d={path}
          fill={`url(#${gradId})`}
          stroke="var(--xmas-snow-edge, transparent)"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        {/* Crisp top highlight rim for subtle plush 3D depth */}
        <path
          d={path}
          fill="none"
          stroke="rgba(255, 255, 255, 0.78)"
          strokeWidth="1"
          strokeLinejoin="round"
          style={{ clipPath: 'inset(0 0 56% 0)' }}
        />
      </svg>
    </div>
  );
};

export default SnowCap;
