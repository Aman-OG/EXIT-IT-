import React, { useId } from 'react';
import { CHRISTMAS_THEME_ENABLED } from './christmasConfig';

/**
 * Shared seamless join Y coordinates inside viewBox height 44:
 *   - Top snow crest join:     y = 11 (flat horizontal tangent)
 *   - Underside shadow join:   y = 20
 *   - Bottom melt lip join:    y = 26
 *   - Card top border aligns around y = 18 (so mounds billow 10-16px ABOVE card,
 *     bottom lip rests 6-8px ON card, and corners drape down to y = 41 along the sides).
 */

const LEFT_DRAPE_PATHS = {
  // Full plush left corner drape (wrapping rounded card corner)
  body:
    'M 0,40 C -0.5,31 1.5,19 7,12 C 12,6 20,4 28,7 C 32,8.5 34,10.5 36,11 L 36,26 C 31,26 26,23.5 21,25 C 14,27 9,33 5,39.5 C 3.5,42 0.2,42 0,40 Z',
  // Cool icy-blue-grey underside contour hugging the bottom edge
  shade:
    'M 0,40 C 0.2,42 3.5,42 5,39.5 C 9,33 14,27 21,25 C 26,23.5 31,26 36,26 L 36,20 C 30,20 25,18.5 19,20.5 C 12,23 7,29 3,36 C 1.5,38 0.2,39 0,40 Z',
};

const RIGHT_DRAPE_PATHS = {
  body:
    'M 0,11 C 2,10.5 5,8 10,6 C 18,3 26,6 30,13 C 34.5,20 36.5,31 36,40 C 35.8,42 32.5,42 31,39.5 C 27,33 22,27 15,25 C 10,23.5 5,26 0,26 Z',
  shade:
    'M 0,20 C 6,20 11,18.5 17,20.5 C 24,23 29,29 33,36 C 34.5,38 35.8,39 36,40 C 35.8,42 32.5,42 31,39.5 C 27,33 22,27 15,25 C 10,23.5 5,26 0,26 Z',
};

// Standard middle drifts (viewBox="0 0 180 44") — 3 rich rolling billows
const MID_STANDARD = [
  {
    body: 'M 0,11 C 14,11 22,2 40,2 C 58,2 68,12 86,12 C 104,12 114,3 136,3 C 154,3 166,11 180,11 L 180,26 C 164,26 152,22 134,24 C 116,26 102,29 84,26 C 66,23 50,22 34,25 C 20,27 10,26 0,26 Z',
    shade: 'M 0,20 C 12,20 22,22 36,20 C 52,18 66,18 84,21 C 102,24 118,21 136,19 C 154,17 166,20 180,20 L 180,26 C 164,26 152,22 134,24 C 116,26 102,29 84,26 C 66,23 50,22 34,25 C 20,27 10,26 0,26 Z',
  },
  {
    body: 'M 0,11 C 18,11 28,4 48,4 C 66,4 74,13 94,13 C 116,13 128,1.5 148,2 C 164,2.5 170,11 180,11 L 180,26 C 168,26 156,28 140,26 C 120,23 106,21 88,25 C 70,28 54,23 36,24 C 20,25 10,26 0,26 Z',
    shade: 'M 0,20 C 12,20 22,19 38,19 C 56,19 72,22 90,20 C 108,17 124,18 142,21 C 156,23 168,20 180,20 L 180,26 C 168,26 156,28 140,26 C 120,23 106,21 88,25 C 70,28 54,23 36,24 C 20,25 10,26 0,26 Z',
  },
  {
    body: 'M 0,11 C 10,11 16,3.5 32,3.5 C 50,3.5 58,11 76,11 C 94,11 104,1.5 124,1.5 C 142,1.5 152,12 168,12 C 174,12 177,11 180,11 L 180,26 C 164,26 152,23 136,25 C 118,28 100,22 82,24 C 64,27 48,28 30,25 C 16,23 8,26 0,26 Z',
    shade: 'M 0,20 C 10,20 18,18 32,20 C 48,22 64,22 82,19 C 100,17 118,22 136,20 C 152,18 164,20 180,20 L 180,26 C 164,26 152,23 136,25 C 118,28 100,22 82,24 C 64,27 48,28 30,25 C 16,23 8,26 0,26 Z',
  },
];

// Wide middle drifts (viewBox="0 0 480 44") — 7–8 distinct billowing mounds for wide panels
const MID_WIDE = [
  {
    body: 'M 0,11 C 18,11 28,2 50,2 C 72,2 84,12 106,12 C 128,12 140,3 166,3 C 192,3 206,13 230,13 C 254,13 266,1.5 292,1.5 C 318,1.5 330,12 356,12 C 382,12 396,3 422,3 C 446,3 460,11 480,11 L 480,26 C 458,26 440,22 418,24 C 394,26 376,29 352,25 C 328,21 310,23 288,26 C 266,29 246,23 224,25 C 202,27 184,22 162,24 C 140,26 122,29 98,25 C 76,21 56,22 36,25 C 18,27 8,26 0,26 Z',
    shade: 'M 0,20 C 16,20 28,21 46,20 C 66,18 82,18 102,20 C 124,23 142,20 164,19 C 188,18 206,22 228,20 C 250,18 268,23 290,21 C 314,19 332,18 354,20 C 378,23 398,20 420,19 C 442,18 460,20 480,20 L 480,26 C 458,26 440,22 418,24 C 394,26 376,29 352,25 C 328,21 310,23 288,26 C 266,29 246,23 224,25 C 202,27 184,22 162,24 C 140,26 122,29 98,25 C 76,21 56,22 36,25 C 18,27 8,26 0,26 Z',
  },
  {
    body: 'M 0,11 C 22,11 32,3.5 58,3.5 C 82,3.5 96,13 120,13 C 146,13 160,1.5 186,2 C 212,2.5 224,11 250,11 C 276,11 290,3 316,3 C 342,3 358,13 382,13 C 406,13 422,2 444,2.5 C 462,3 470,11 480,11 L 480,26 C 460,26 442,28 418,25 C 394,22 374,23 350,26 C 326,29 306,22 284,24 C 262,26 244,28 220,25 C 196,22 178,21 154,24 C 130,27 110,28 86,25 C 62,22 44,23 24,25 C 12,26 5,26 0,26 Z',
    shade: 'M 0,20 C 20,20 34,18 56,19 C 78,20 96,23 118,21 C 142,19 162,18 186,20 C 210,22 228,22 250,20 C 272,18 292,19 314,21 C 338,23 358,20 380,20 C 402,20 422,22 444,21 C 460,20 470,20 480,20 L 480,26 C 460,26 442,28 418,25 C 394,22 374,23 350,26 C 326,29 306,22 284,24 C 262,26 244,28 220,25 C 196,22 178,21 154,24 C 130,27 110,28 86,25 C 62,22 44,23 24,25 C 12,26 5,26 0,26 Z',
  },
];

const SIZE_CONFIG = {
  // height maps to viewBox height 44; offset moves SVG top above card border so card edge hits y ≈ 18
  lg: { height: 34, offsetClass: 'xmas-snowcap-lg', cornerW: 28 },
  md: { height: 28, offsetClass: 'xmas-snowcap-md', cornerW: 24 },
  sm: { height: 20, offsetClass: 'xmas-snowcap-sm', cornerW: 17 },
};

/**
 * Plush 3-part SVG snowdrift cap resting cleanly along rounded card tops:
 * fixed corner drapes wrap smoothly without horizontal stretching, while the
 * billowing middle adapts seamlessly to any card width.
 */
const SnowCap = ({ variant = 0, size = 'md', wide = false, className = '' }) => {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');

  if (!CHRISTMAS_THEME_ENABLED) return null;

  // Full-width rolling snow horizon bank along horizontal section borders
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
          height="32"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--xmas-snow-top, #ffffff)" />
              <stop offset="58%" stopColor="var(--xmas-snow-mid, #edf3fa)" />
              <stop offset="100%" stopColor="var(--xmas-snow-shade, #c2d2e5)" />
            </linearGradient>
            <pattern id={patternId} width="320" height="32" patternUnits="userSpaceOnUse">
              {/* Soft icy shadow crest underneath the rolling bank */}
              <path
                d="M0,18 C28,5 58,15 92,8 C128,1 162,14 198,7 C232,1 264,13 294,10 C306,9 314,14 320,18 L320,32 L0,32 Z"
                fill="var(--xmas-snow-deep, #9fb4cd)"
                opacity="0.35"
              />
              {/* Main billowing white snowbank */}
              <path
                d="M0,20 C26,7 56,16 90,9 C126,2 160,15 196,8 C230,2 262,14 292,11 C306,10 314,15 320,20 L320,32 L0,32 Z"
                fill={`url(#${gradId})`}
              />
            </pattern>
          </defs>
          <rect width="100%" height="32" fill={`url(#${patternId})`} />
        </svg>
      </div>
    );
  }

  const cfg = SIZE_CONFIG[size] || SIZE_CONFIG.md;
  const midList = wide ? MID_WIDE : MID_STANDARD;
  const mid = midList[Math.abs(variant) % midList.length];
  const midViewBoxW = wide ? 480 : 180;
  const gradL = `xmas-cap-l-${uid}`;
  const gradM = `xmas-cap-m-${uid}`;
  const gradR = `xmas-cap-r-${uid}`;

  const renderGrad = (id) => (
    <defs>
      <linearGradient id={id} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="var(--xmas-snow-top, #ffffff)" />
        <stop offset="55%" stopColor="var(--xmas-snow-mid, #f0f5fb)" />
        <stop offset="100%" stopColor="var(--xmas-snow-shade, #c6d6e8)" />
      </linearGradient>
    </defs>
  );

  return (
    <div
      className={`xmas-snowcap ${cfg.offsetClass} pointer-events-none select-none ${className}`}
      style={{ height: `${cfg.height}px` }}
      aria-hidden="true"
    >
      {/* Left corner drape — fixed aspect ratio so rounded corner wrap never stretches */}
      <svg
        width={cfg.cornerW}
        height={cfg.height}
        viewBox="0 0 36 44"
        preserveAspectRatio="none"
        className="xmas-snowcap-part flex-shrink-0"
        aria-hidden="true"
      >
        {renderGrad(gradL)}
        <path d={LEFT_DRAPE_PATHS.body} fill={`url(#${gradL})`} />
        <path d={LEFT_DRAPE_PATHS.shade} fill="var(--xmas-snow-deep, #a9bfd6)" opacity="0.55" />
      </svg>

      {/* Seamless billowing middle mounds */}
      <svg
        width="100%"
        height={cfg.height}
        viewBox={`0 0 ${midViewBoxW} 44`}
        preserveAspectRatio="none"
        className="xmas-snowcap-part flex-1 min-w-0 -mx-[1px]"
        aria-hidden="true"
      >
        {renderGrad(gradM)}
        <path d={mid.body} fill={`url(#${gradM})`} />
        <path d={mid.shade} fill="var(--xmas-snow-deep, #a9bfd6)" opacity="0.55" />
      </svg>

      {/* Right corner drape — fixed aspect ratio so rounded corner wrap never stretches */}
      <svg
        width={cfg.cornerW}
        height={cfg.height}
        viewBox="0 0 36 44"
        preserveAspectRatio="none"
        className="xmas-snowcap-part flex-shrink-0"
        aria-hidden="true"
      >
        {renderGrad(gradR)}
        <path d={RIGHT_DRAPE_PATHS.body} fill={`url(#${gradR})`} />
        <path d={RIGHT_DRAPE_PATHS.shade} fill="var(--xmas-snow-deep, #a9bfd6)" opacity="0.55" />
      </svg>
    </div>
  );
};

export default SnowCap;
