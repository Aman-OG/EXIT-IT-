import React, { useMemo } from 'react';
import { CHRISTMAS_THEME_ENABLED } from './christmasConfig';

// Deterministic pseudo-random helper so flake positions stay stable across renders.
const seeded = (seed) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

const SnowflakeIcon = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
    <path d="M12 5l-2-2M12 5l2-2M12 19l-2 2M12 19l2 2M5 12l-2-2M5 12l-2 2M19 12l2-2M19 12l2 2" />
  </svg>
);

const StarSparkle = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 2l1.8 7.2L21 12l-7.2 2.8L12 22l-1.8-7.2L3 12l7.2-2.8L12 2z" />
  </svg>
);

/**
 * Subtle CSS-animated snowfall + scattered winter sparkle particles.
 * Renders pure GPU-composited transforms with pointer-events disabled.
 * Pauses gently under prefers-reduced-motion.
 */
const Snowfall = () => {
  const { dots, flakes, stars } = useMemo(() => {
    const dotList = Array.from({ length: 34 }, (_, i) => {
      const r1 = seeded(i + 1);
      const r2 = seeded(i + 101);
      const r3 = seeded(i + 201);
      const r4 = seeded(i + 301);
      const size = 1.6 + r1 * 2.4; // 1.6px – 4px crisp subtle dots
      return {
        id: `d-${i}`,
        left: `${(r2 * 100).toFixed(2)}%`,
        size: `${size.toFixed(1)}px`,
        opacity: (0.28 + r3 * 0.52).toFixed(2),
        duration: `${(16 + r4 * 22).toFixed(1)}s`,
        delay: `${(-r3 * 28).toFixed(1)}s`,
        drift: `${((r1 - 0.5) * 48).toFixed(0)}px`,
        mobileHidden: i % 2 === 1,
        warm: i % 5 === 0,
      };
    });

    const flakeList = Array.from({ length: 8 }, (_, i) => {
      const r1 = seeded(i + 501);
      const r2 = seeded(i + 601);
      const r3 = seeded(i + 701);
      return {
        id: `f-${i}`,
        left: `${(6 + r1 * 88).toFixed(2)}%`,
        size: Math.round(9 + r2 * 7),
        opacity: (0.18 + r3 * 0.24).toFixed(2),
        duration: `${(24 + r2 * 18).toFixed(1)}s`,
        delay: `${(-r1 * 26).toFixed(1)}s`,
        drift: `${((r3 - 0.5) * 56).toFixed(0)}px`,
        mobileHidden: i % 2 === 1,
      };
    });

    const starList = Array.from({ length: 9 }, (_, i) => {
      const r1 = seeded(i + 801);
      const r2 = seeded(i + 901);
      const r3 = seeded(i + 1001);
      return {
        id: `s-${i}`,
        top: `${(4 + r1 * 68).toFixed(2)}%`,
        left: `${(3 + r2 * 94).toFixed(2)}%`,
        size: Math.round(6 + r3 * 5),
        duration: `${(4.8 + r2 * 4.5).toFixed(1)}s`,
        delay: `${(r3 * 5).toFixed(1)}s`,
        mobileHidden: i % 2 === 1,
      };
    });

    return { dots: dotList, flakes: flakeList, stars: starList };
  }, []);

  if (!CHRISTMAS_THEME_ENABLED) return null;

  return (
    <div className="xmas-snow-layer pointer-events-none select-none" aria-hidden="true">
      {/* Gentle drifting snow particles */}
      {dots.map((d) => (
        <span
          key={d.id}
          className={`xmas-snow-dot ${d.warm ? 'xmas-snow-warm' : ''} ${d.mobileHidden ? 'xmas-hide-mobile' : ''}`}
          style={{
            left: d.left,
            width: d.size,
            height: d.size,
            '--xmas-opacity': d.opacity,
            '--xmas-drift': d.drift,
            animationDuration: d.duration,
            animationDelay: d.delay,
          }}
        />
      ))}

      {/* Delicate crisp rotating snowflakes */}
      {flakes.map((f) => (
        <span
          key={f.id}
          className={`xmas-snow-flake ${f.mobileHidden ? 'xmas-hide-mobile' : ''}`}
          style={{
            left: f.left,
            '--xmas-opacity': f.opacity,
            '--xmas-drift': f.drift,
            animationDuration: f.duration,
            animationDelay: f.delay,
          }}
        >
          <SnowflakeIcon size={f.size} />
        </span>
      ))}

      {/* Soft static-position twinkling winter stars */}
      {stars.map((s) => (
        <span
          key={s.id}
          className={`xmas-twinkle-star ${s.mobileHidden ? 'xmas-hide-mobile' : ''}`}
          style={{
            top: s.top,
            left: s.left,
            animationDuration: s.duration,
            animationDelay: s.delay,
          }}
        >
          <StarSparkle size={s.size} />
        </span>
      ))}
    </div>
  );
};

export default Snowfall;
