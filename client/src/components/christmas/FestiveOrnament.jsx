import React from 'react';
import { CHRISTMAS_THEME_ENABLED } from './christmasConfig';
import SantaHatAccent from './SantaHatAccent';

/**
 * Minimal modern hanging bauble ornament (SVG line-art + muted color fill).
 * Used sparingly as a refined corner accent on hero/auth/dashboard cards.
 */
export const HangingOrnament = ({
  color = 'gold',
  size = 24,
  lineHeight = 28,
  delay = '0s',
  duration = '7s',
  className = '',
}) => {
  if (!CHRISTMAS_THEME_ENABLED) return null;

  const palette = {
    gold: { body: '#c9a350', highlight: '#f2dfb0', cap: '#8f7232' },
    red: { body: '#b83c44', highlight: '#e08b90', cap: '#c9a350' },
    green: { body: '#2f7a57', highlight: '#7abfa0', cap: '#c9a350' },
  };
  const c = palette[color] || palette.gold;
  const totalHeight = lineHeight + size + 8;

  return (
    <svg
      width={size}
      height={totalHeight}
      viewBox={`0 0 32 ${totalHeight}`}
      fill="none"
      className={`xmas-ornament pointer-events-none select-none ${className}`}
      style={{ animationDelay: delay, animationDuration: duration }}
      aria-hidden="true"
    >
      {/* Hairline hanging thread */}
      <line x1="16" y1="0" x2="16" y2={lineHeight} stroke={c.cap} strokeWidth="1" strokeOpacity="0.6" />
      {/* Ornament cap & ring */}
      <rect x="12.5" y={lineHeight} width="7" height="4" rx="1.2" fill={c.cap} />
      {/* Main round bauble */}
      <circle cx="16" cy={lineHeight + 4 + size / 2} r={size / 2 - 2} fill={c.body} fillOpacity="0.88" />
      <circle
        cx="16"
        cy={lineHeight + 4 + size / 2}
        r={size / 2 - 2}
        stroke="rgba(255,244,217,0.35)"
        strokeWidth="0.9"
      />
      {/* Delicate curved shine */}
      <path
        d={`M${16 - size / 4.5} ${lineHeight + 4 + size / 2.6} Q${16 - size / 5} ${lineHeight + 4 + size / 4.5} ${16 - size / 12} ${lineHeight + 4 + size / 5}`}
        stroke={c.highlight}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Delicate equatorial gold stripe */}
      <line
        x1={16 - size / 2 + 3.5}
        y1={lineHeight + 4 + size / 2}
        x2={16 + size / 2 - 3.5}
        y2={lineHeight + 4 + size / 2}
        stroke={c.highlight}
        strokeWidth="0.9"
        strokeOpacity="0.5"
      />
    </svg>
  );
};

/**
 * Tiny crisp 4-point muted gold seasonal star icon.
 */
export const FestiveStar = ({ size = 12, className = '' }) => {
  if (!CHRISTMAS_THEME_ENABLED) return null;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`pointer-events-none select-none flex-shrink-0 ${className}`}
      aria-hidden="true"
    >
      <path d="M12 2l2.1 7.9L22 12l-7.9 2.1L12 22l-2.1-7.9L2 12l7.9-2.1L12 2z" />
    </svg>
  );
};

/**
 * Tiny delicate snowflake SVG mark for subtle seasonal badges.
 */
export const FestiveSnowflake = ({ size = 12, className = '' }) => {
  if (!CHRISTMAS_THEME_ENABLED) return null;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className={`pointer-events-none select-none flex-shrink-0 ${className}`}
      aria-hidden="true"
    >
      <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
      <path d="M12 5l-2-2M12 5l2-2M12 19l-2 2M12 19l2 2M5 12l-2-2M5 12l-2 2M19 12l2-2M19 12l2 2" />
    </svg>
  );
};

/**
 * Wrapper that pairs the existing ExitItLogo with an optional tiny Santa hat overlay.
 * Leaves the underlying ExitItLogo component completely untouched.
 */
export const FestiveLogoBadge = ({ children, hatSize = 18, hatClassName = '' }) => {
  if (!CHRISTMAS_THEME_ENABLED) return children;

  return (
    <span className="relative inline-flex items-center justify-center flex-shrink-0">
      {children}
      <SantaHatAccent
        size={hatSize}
        className={`absolute -top-2 -left-1.5 -rotate-[18deg] drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] ${hatClassName}`}
      />
    </span>
  );
};
