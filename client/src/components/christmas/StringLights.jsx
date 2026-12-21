import React, { useMemo, useId } from 'react';
import { CHRISTMAS_THEME_ENABLED } from './christmasConfig';

const BULB_COLORS = ['warm', 'red', 'green', 'gold'];

/**
 * Delicate horizontal Christmas string lights inspired by classic warm fairy lights.
 * Uses a seamless repeating SVG wave wire with softly glowing muted bulbs.
 * Automatically respects prefers-reduced-motion via christmas.css.
 */
const StringLights = ({ variant = 'header', className = '' }) => {
  const rawId = useId();
  const patternId = `xmas-wire-${variant}-${rawId.replace(/:/g, '')}`;

  // Use enough bulbs to cover ultrawide monitors seamlessly; wrapper clips cleanly horizontally.
  const bulbs = useMemo(() => {
    const count = variant === 'subtle' ? 28 : 42;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      color: BULB_COLORS[i % BULB_COLORS.length],
      // Stagger subtle breathing delays so lights feel alive without flashing
      delay: `${((i * 0.73) % 6).toFixed(2)}s`,
      duration: `${(5.5 + (i % 4) * 1.1).toFixed(1)}s`,
      // Alternate vertical drop slightly along the gentle wave crest/trough
      drop: i % 2 === 0 ? 'xmas-bulb-high' : 'xmas-bulb-low',
    }));
  }, [variant]);

  if (!CHRISTMAS_THEME_ENABLED) return null;

  return (
    <div
      className={`xmas-lights xmas-lights-${variant} pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Continuous subtle scalloped wire — stays strictly inside 0..14 viewBox with zero clipping */}
      <svg className="xmas-lights-wire" height="14" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <pattern id={patternId} width="120" height="14" patternUnits="userSpaceOnUse">
            <path
              d="M0 6 Q30 12 60 6 Q90 0 120 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
          </pattern>
        </defs>
        <rect width="100%" height="14" fill={`url(#${patternId})`} />
      </svg>

      {/* Evenly spaced warm glowing bulbs */}
      <div className="xmas-lights-row">
        {bulbs.map((bulb) => (
          <span
            key={bulb.id}
            className={`xmas-bulb xmas-bulb-${bulb.color} ${bulb.drop}`}
            style={{
              animationDelay: bulb.delay,
              animationDuration: bulb.duration,
            }}
          >
            <span className="xmas-bulb-socket" />
            <span className="xmas-bulb-glass" />
          </span>
        ))}
      </div>
    </div>
  );
};

export default StringLights;
