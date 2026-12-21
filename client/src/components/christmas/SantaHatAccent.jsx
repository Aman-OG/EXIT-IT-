import React from 'react';
import { CHRISTMAS_THEME_ENABLED } from './christmasConfig';

/**
 * Tiny tasteful Santa hat overlay positioned over the existing ExitItLogo mortarboard.
 * Preserves the exact original EX-IT logo underneath without replacing it.
 */
const SantaHatAccent = ({ className = '', size = 18 }) => {
  if (!CHRISTMAS_THEME_ENABLED) return null;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`xmas-santa-hat pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Main muted crimson hat body curving slightly to the right */}
      <path
        d="M5 20C6 10 13 4 21 5C26 5.5 30 9.5 31 15C28 12.5 25 11.5 22 12.5C22.5 15 22.8 17.5 23 20H5Z"
        fill="#be3c45"
      />
      {/* Subtle shading highlight */}
      <path
        d="M9 18C10 11 15 7 20.5 7.5C23 7.7 25 8.8 26.8 10.6C23.5 9.2 19 9.5 15.5 12C13 13.8 11.5 16 10.8 18H9Z"
        fill="#d4555d"
        opacity="0.55"
      />
      {/* Warm cream fur brim */}
      <rect x="3" y="18.5" width="22" height="5.5" rx="2.75" fill="#f5efe2" />
      {/* Soft shadow under brim */}
      <rect x="3.5" y="22.8" width="21" height="1.2" rx="0.6" fill="#d8cbb5" opacity="0.6" />
      {/* Soft cream pom-pom */}
      <circle cx="31.5" cy="15.8" r="3.4" fill="#f5efe2" />
      <circle cx="30.6" cy="14.9" r="1.2" fill="#fffaf0" opacity="0.8" />
    </svg>
  );
};

export default SantaHatAccent;
