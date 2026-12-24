import React, { useId } from 'react';
import { CHRISTMAS_THEME_ENABLED } from './christmasConfig';

/**
 * Bespoke, asymmetric hand-crafted snowdrift SVGs tailored per card size:
 *   - sm: Slim wind-blown drifts for wide list rows (Leaderboard / Top-10 style)
 *   - md: Puffy, playful snow caps with side overhangs (CourseCards / StatCards)
 *   - lg: Thick, dramatic snow blankets with deep corner wraps (KPI / Hero / Auth)
 *   - xl: Long multi-drift blankets for wide full-width panels (Courses / Resume / Callout)
 *
 * Each cap uses 3 painted layers for real snow depth (not flat white):
 *   1. Main snow body gradient (pure white -> cool ice-blue-grey)
 *   2. Sculpted underside & fold shadow contour (--xmas-snow-deep)
 *   3. Crisp sunny specular top-ridge highlight
 */

// ── SMALL: Sleek uneven wind-blown drifts for row cards (viewBox="0 0 600 28") ──
const SM_VARIANTS = [
  {
    body: 'M1,18 C0,12 4,7 14,6 C32,4 52,8 78,7 C108,6 132,3 166,5 C202,7 228,11 264,10 C304,9 336,4 378,5 C418,6 452,10 492,8 C528,6 560,3 582,6 C594,7 600,12 599,19 C598,23 594,25 591,22 C586,16 574,15 554,17 C522,20 492,16 456,19 C420,21 384,15 344,17 C304,19 266,21 224,18 C184,15 148,18 110,16 C72,14 40,17 16,17 C8,17 4,22 2,22 C0,22 1,20 1,18 Z',
    shade: 'M1,18 C1,20 0,22 2,22 C4,22 8,17 16,17 C40,17 72,14 110,16 C148,18 184,15 224,18 C266,21 304,19 344,17 C384,15 420,21 456,19 C492,16 522,20 554,17 C574,15 586,16 591,22 C594,25 598,23 599,19 L598,15 C590,12 574,11 552,13 C520,16 488,12 454,14 C418,16 382,11 342,13 C302,15 264,17 224,14 C184,11 146,14 108,12 C70,10 38,13 15,13 C8,13 3,15 1,18 Z',
    hi: 'M16,7 C36,5 58,9 84,8 M124,6 C152,3 184,6 212,9 M322,7 C358,3 394,5 432,8 M516,8 C544,4 568,4 584,7',
  },
  {
    body: 'M2,20 C0,14 6,6 20,5 C44,3 72,4 106,8 C138,11 174,12 214,9 C252,6 286,3 324,6 C362,9 396,12 436,10 C474,8 504,4 540,4 C568,4 590,6 596,12 C600,16 600,22 596,24 C592,25 588,19 576,17 C546,14 510,18 472,17 C432,16 392,20 350,18 C312,16 274,14 234,17 C192,20 150,19 112,16 C76,13 42,17 18,16 C10,16 5,24 2,20 Z',
    shade: 'M2,20 C5,24 10,16 18,16 C42,17 76,13 112,16 C150,19 192,20 234,17 C274,14 312,16 350,18 C392,20 432,16 472,17 C510,18 546,14 576,17 C588,19 592,25 596,24 L597,18 C590,14 578,12 560,12 C528,12 496,14 462,13 C424,12 388,15 348,14 C310,12 272,10 232,13 C192,16 152,15 114,12 C78,9 44,13 18,12 C9,12 4,15 2,20 Z',
    hi: 'M22,6 C52,4 82,6 112,9 M252,7 C286,3 318,5 350,9 M486,6 C520,3 552,3 582,6',
  },
  {
    body: 'M1,19 C0,11 6,5 18,5 C46,5 76,10 112,9 C150,8 178,3 216,4 C252,5 282,11 322,10 C358,9 390,4 428,4 C466,4 498,9 536,8 C562,7 580,5 592,8 C598,10 600,15 598,21 C596,25 591,23 587,18 C578,14 558,15 530,17 C494,20 458,17 422,16 C384,15 348,20 310,18 C272,16 238,14 200,17 C160,20 124,19 86,16 C54,13 28,17 12,18 C5,19 2,24 1,19 Z',
    shade: 'M1,19 C2,24 5,19 12,18 C28,17 54,13 86,16 C124,19 160,20 200,17 C238,14 272,16 310,18 C348,20 384,15 422,16 C458,17 494,20 530,17 C558,15 578,14 587,18 C591,23 596,25 598,21 L597,15 C590,11 574,11 550,12 C518,14 484,13 448,12 C406,11 368,15 328,14 C288,12 248,10 206,13 C166,16 128,15 90,12 C56,10 30,13 13,14 C6,14 2,16 1,19 Z',
    hi: 'M18,6 C46,6 76,10 108,10 M176,5 C208,3 238,5 266,9 M386,6 C418,4 452,4 482,8',
  },
  {
    body: 'M2,21 C0,15 4,8 14,6 C38,2 68,6 98,8 C134,11 168,9 204,5 C238,2 272,3 306,8 C340,12 376,11 414,8 C450,5 484,3 522,5 C554,7 578,6 590,9 C598,11 600,17 598,22 C595,25 591,20 584,17 C566,13 540,16 508,17 C470,19 434,15 396,17 C358,19 322,22 284,19 C248,16 212,13 176,17 C140,20 104,19 68,16 C40,13 20,16 10,18 C5,20 3,24 2,21 Z',
    shade: 'M2,21 C3,24 5,20 10,18 C20,16 40,13 68,16 C104,19 140,20 176,17 C212,13 248,16 284,19 C322,22 358,19 396,17 C434,15 470,19 508,17 C540,16 566,13 584,17 C591,20 595,25 598,22 L597,16 C590,12 574,11 552,12 C522,13 488,13 452,13 C412,13 374,15 336,15 C296,15 256,11 214,12 C176,13 138,16 100,13 C68,11 40,10 14,13 C7,14 3,17 2,21 Z',
    hi: 'M22,5 C48,3 74,6 98,9 M214,5 C244,2 272,3 298,8 M454,6 C486,3 522,4 554,7',
  },
];

// ── MEDIUM: Puffy playful snow caps with drooping side overhangs (viewBox="0 0 280 44") ──
const MD_VARIANTS = [
  // Asymmetric left peak + high right mound + chunky rounded corner hangs (WILDWOOD style)
  {
    body: 'M2,34 C0,24 1,14 7,9 C16,3 34,2 54,5 C74,8 90,13 112,11 C134,9 150,3 174,4 C196,5 212,9 232,7 C250,5 264,4 272,10 C278,15 280,25 277,35 C275,39 270,38 269,32 C266,22 257,19 242,20 C222,22 204,26 182,22 C160,18 140,17 118,22 C94,27 72,21 50,20 C28,19 16,22 10,31 C7,37 3,39 2,34 Z',
    shade: 'M2,34 C3,39 7,37 10,31 C16,22 28,19 50,20 C72,21 94,27 118,22 C140,17 160,18 182,22 C204,26 222,22 242,20 C257,19 266,22 269,32 C270,38 275,39 277,35 L276,26 C272,17 260,14 242,15 C220,16 202,20 180,16 C158,13 138,12 116,17 C94,21 72,16 50,15 C28,14 14,17 7,25 C4,28 2,31 2,34 Z',
    fold: 'M28,11 C46,9 66,12 86,16 C70,15 50,12 28,11 Z M132,12 C152,7 174,8 192,13 C172,11 152,11 132,12 Z',
    hi: 'M18,6 C34,3 54,4 70,8 M142,7 C160,4 180,4 198,8 M234,8 C248,5 262,6 270,11',
  },
  // Big center pillow dome + slim graceful side curls (KLARA style)
  {
    body: 'M3,30 C0,21 4,13 14,10 C32,6 54,10 74,7 C98,3 118,1 142,1 C168,1 188,5 212,9 C232,12 252,7 266,10 C275,12 279,20 277,30 C275,35 270,34 268,28 C264,20 250,19 232,21 C208,24 184,18 158,20 C130,22 108,26 82,22 C58,18 36,18 18,22 C11,24 6,35 3,30 Z',
    shade: 'M3,30 C6,35 11,24 18,22 C36,18 58,18 82,22 C108,26 130,22 158,20 C184,18 208,24 232,21 C250,19 264,20 268,28 C270,34 275,35 277,30 L276,22 C270,16 254,14 232,16 C208,18 184,13 158,14 C132,16 108,19 82,16 C58,13 36,13 18,17 C10,19 5,23 3,30 Z',
    fold: 'M86,10 C112,5 142,5 170,9 C144,8 114,8 86,10 Z',
    hi: 'M98,4 C122,1.5 152,1.5 178,5 M20,10 C38,8 56,10 72,9',
  },
  // Low cozy undulating ridge with puffy side nubs (Jimmy style)
  {
    body: 'M2,32 C0,22 3,13 12,9 C24,4 42,6 60,7 C80,8 96,4 118,5 C138,6 154,10 176,8 C196,6 216,3 238,5 C254,7 268,8 274,14 C279,20 280,27 277,33 C275,37 270,35 268,29 C264,21 252,19 236,21 C214,24 192,22 168,20 C142,18 116,25 90,22 C66,19 46,17 26,20 C14,22 7,28 5,33 C3,37 2,35 2,32 Z',
    shade: 'M2,32 C2,35 3,37 5,33 C7,28 14,22 26,20 C46,17 66,19 90,22 C116,25 142,18 168,20 C192,22 214,24 236,21 C252,19 264,21 268,29 C270,35 275,37 277,33 L276,24 C270,17 254,14 236,16 C214,18 192,16 168,15 C142,13 116,19 90,17 C66,14 46,13 26,15 C14,17 6,21 2,32 Z',
    fold: 'M98,9 C118,7 138,9 156,12 C136,11 116,10 98,9 Z M200,9 C222,6 244,8 258,12 C240,10 220,10 200,9 Z',
    hi: 'M18,7 C38,5 58,8 78,8 M104,6 C126,5 146,8 166,10 M208,6 C228,4 248,5 266,10',
  },
  // Tall sweeping left dome sloping diagonally down toward the right (KILLING CASTRO style)
  {
    body: 'M2,35 C0,25 2,13 10,8 C26,1 54,1 80,3 C106,6 126,11 154,11 C180,11 200,7 224,7 C244,7 262,6 272,11 C279,15 280,24 277,33 C275,38 270,36 268,30 C264,21 252,19 236,20 C210,21 186,25 158,23 C128,21 98,17 68,20 C42,22 22,22 12,30 C7,34 4,40 2,35 Z',
    shade: 'M2,35 C4,40 7,34 12,30 C22,22 42,22 68,20 C98,17 128,21 158,23 C186,25 210,21 236,20 C252,19 264,21 268,30 C270,36 275,38 277,33 L276,24 C271,16 254,14 234,15 C210,16 186,19 158,18 C128,16 98,13 68,15 C42,17 20,17 9,25 C5,28 3,31 2,35 Z',
    fold: 'M26,7 C54,4 82,6 108,12 C80,9 52,8 26,7 Z',
    hi: 'M20,5 C46,2 76,2 102,6 M206,8 C228,7 250,7 266,11',
  },
];

// ── LARGE: Thick dramatic snow blankets with deep corner wraps (viewBox="0 0 360 54") ──
const LG_VARIANTS = [
  // Heavy sweeping left pile + sculpted dip + right swell + deep rounded corner hugs (Breaking Bad style)
  {
    body: 'M2,42 C-1,30 2,16 12,10 C28,2 62,1 96,4 C132,7 160,15 196,13 C232,11 260,3 296,4 C324,5 344,7 352,15 C359,22 361,34 358,44 C355,49 349,47 347,39 C342,27 328,23 306,25 C278,28 250,33 218,28 C186,23 158,21 124,27 C90,32 58,26 32,26 C18,26 11,33 7,42 C5,47 3,47 2,42 Z',
    shade: 'M2,42 C3,47 5,47 7,42 C11,33 18,26 32,26 C58,26 90,32 124,27 C158,21 186,23 218,28 C250,33 278,28 306,25 C328,23 342,27 347,39 C349,47 355,49 358,44 L356,33 C350,21 334,17 308,19 C280,22 250,26 218,22 C186,17 156,15 122,20 C88,25 58,20 32,20 C16,20 8,25 4,34 C3,37 2,40 2,42 Z',
    fold: 'M24,10 C56,5 94,7 132,15 C96,12 60,10 24,10 Z M234,12 C264,7 298,6 326,12 C296,10 264,10 234,12 Z',
    hi: 'M24,7 C58,2.5 96,3 132,8 M248,8 C278,4 314,4 342,11',
  },
  // Lower left shoulder sweeping up to tall lush right ridge (Outlander style)
  {
    body: 'M2,38 C0,27 4,16 14,12 C34,6 62,10 92,10 C124,10 150,4 184,5 C216,6 244,1 278,1 C312,1 338,4 349,13 C358,20 361,32 358,44 C355,49 349,47 347,39 C343,27 328,23 306,26 C276,30 246,32 214,27 C184,22 152,20 120,25 C88,30 58,24 34,24 C18,24 10,29 6,38 C4,43 2,42 2,38 Z',
    shade: 'M2,38 C2,42 4,43 6,38 C10,29 18,24 34,24 C58,24 88,30 120,25 C152,20 184,22 214,27 C246,32 276,30 306,26 C328,23 343,27 347,39 C349,47 355,49 358,44 L356,32 C350,21 334,17 308,20 C278,23 246,25 214,21 C184,16 152,14 120,19 C88,23 58,18 34,18 C17,18 8,23 4,31 C3,34 2,36 2,38 Z',
    fold: 'M216,10 C252,4 294,4 330,12 C294,9 252,8 216,10 Z M136,10 C162,7 188,8 212,12 C186,11 160,10 136,10 Z',
    hi: 'M22,11 C46,7 72,10 96,10 M236,3.5 C270,1.5 312,2 340,9',
  },
  // Cozy balanced double-pillow drift with deep plush corners
  {
    body: 'M2,40 C-1,29 3,15 13,10 C32,3 64,2 98,6 C132,10 156,14 184,12 C214,10 242,2 278,3 C312,4 338,7 349,15 C358,22 361,33 358,43 C355,48 349,46 347,38 C342,26 326,23 304,25 C274,28 244,32 212,26 C182,21 154,23 122,27 C90,31 60,25 34,25 C18,25 11,31 7,40 C5,45 3,45 2,40 Z',
    shade: 'M2,40 C3,45 5,45 7,40 C11,31 18,25 34,25 C60,25 90,31 122,27 C154,23 182,21 212,26 C244,32 274,28 304,25 C326,23 342,26 347,38 C349,46 355,48 358,43 L356,32 C350,20 332,17 306,19 C276,22 246,25 212,20 C182,16 154,17 122,21 C90,24 60,19 34,19 C17,19 8,24 4,33 C3,36 2,38 2,40 Z',
    fold: 'M28,9 C60,5 94,7 124,13 C92,11 60,9 28,9 Z M218,11 C250,5 288,5 322,12 C288,10 250,9 218,11 Z',
    hi: 'M24,7 C58,3 92,4 126,9 M230,6 C264,3 302,3 336,10',
  },
];

// ── XL: Long multi-drift blankets for full-width panels (viewBox="0 0 900 46") ──
const XL_VARIANTS = [
  {
    body: 'M2,36 C0,25 3,13 12,9 C34,2 72,3 116,7 C160,11 200,13 248,9 C294,5 332,2 378,6 C426,10 466,14 514,10 C562,6 600,2 648,5 C694,8 734,12 782,9 C824,6 862,3 886,10 C896,13 900,23 897,36 C894,43 888,41 885,33 C878,22 860,19 834,22 C796,26 752,29 706,24 C658,19 614,21 566,25 C516,29 468,26 420,22 C372,18 326,22 278,25 C228,28 182,25 134,21 C88,18 46,19 20,23 C10,25 5,32 3,37 C2,41 2,39 2,36 Z',
    shade: 'M2,36 C2,39 2,41 3,37 C5,32 10,25 20,23 C46,19 88,18 134,21 C182,25 228,28 278,25 C326,22 372,18 420,22 C468,26 516,29 566,25 C614,21 658,19 706,24 C752,29 796,26 834,22 C860,19 878,22 885,33 C888,41 894,43 897,36 L895,26 C886,16 866,14 834,16 C794,20 752,22 706,18 C658,14 614,15 566,19 C516,23 468,20 420,16 C372,13 326,16 278,19 C228,22 182,19 134,16 C88,13 44,14 18,18 C8,20 4,26 2,36 Z',
    fold: 'M34,8 C72,4 114,6 154,12 C112,10 72,8 34,8 Z M298,8 C338,4 382,5 422,12 C380,10 338,8 298,8 Z M574,9 C618,4 662,4 704,11 C660,9 616,8 574,9 Z',
    hi: 'M26,5 C66,3 108,5 152,9 M304,6 C346,3 390,4 432,10 M582,6 C626,3 672,4 714,9 M812,9 C846,5 872,5 888,11',
  },
  {
    body: 'M2,35 C0,24 4,14 16,10 C42,4 82,8 128,10 C176,12 216,4 268,3 C316,2 358,8 408,11 C456,14 498,8 548,4 C598,1 644,5 692,10 C740,14 784,10 830,6 C860,4 880,6 890,13 C898,19 900,28 897,37 C894,43 888,40 885,32 C878,21 858,20 828,23 C786,27 740,26 692,22 C644,18 596,21 548,25 C498,29 452,25 404,21 C356,17 310,20 264,25 C216,29 170,26 124,22 C80,18 42,19 18,24 C9,26 5,33 3,37 C2,40 2,38 2,35 Z',
    shade: 'M2,35 C2,38 2,40 3,37 C5,33 9,26 18,24 C42,19 80,18 124,22 C170,26 216,29 264,25 C310,20 356,17 404,21 C452,25 498,29 548,25 C596,21 644,18 692,22 C740,26 786,27 828,23 C858,20 878,21 885,32 C888,40 894,43 897,37 L895,27 C886,16 864,14 830,17 C788,21 740,20 692,16 C644,12 596,15 548,19 C498,23 452,19 404,15 C356,12 310,14 264,19 C216,23 170,20 124,16 C80,13 42,14 18,18 C8,20 4,25 2,35 Z',
    fold: 'M208,9 C252,4 300,3 348,9 C300,7 252,7 208,9 Z M524,9 C572,3 620,3 668,10 C620,8 572,7 524,9 Z',
    hi: 'M22,8 C58,5 96,8 134,10 M216,6 C262,2.5 312,2.5 360,7 M532,6 C580,2 628,2.5 676,8',
  },
  {
    body: 'M2,37 C0,26 4,13 14,9 C40,2 82,2 126,6 C172,10 212,14 260,11 C308,8 348,3 398,4 C448,5 488,11 538,10 C586,9 628,3 676,4 C724,5 764,12 812,10 C848,8 874,5 888,11 C898,16 900,26 897,37 C894,43 888,41 885,33 C878,22 860,19 832,21 C792,25 748,29 702,24 C654,19 608,20 560,25 C512,30 464,25 416,22 C368,19 322,23 274,26 C224,29 178,24 130,20 C84,17 44,19 20,24 C10,26 5,32 3,37 C2,41 2,40 2,37 Z',
    shade: 'M2,37 C2,40 2,41 3,37 C5,32 10,26 20,24 C44,19 84,17 130,20 C178,24 224,29 274,26 C322,23 368,19 416,22 C464,25 512,30 560,25 C608,20 654,19 702,24 C748,29 792,25 832,21 C860,19 878,22 885,33 C888,41 894,43 897,37 L895,27 C886,16 864,13 832,16 C792,19 748,23 702,18 C654,13 608,14 560,19 C512,24 464,19 416,16 C368,13 322,17 274,20 C224,23 178,18 130,15 C84,12 44,14 19,19 C9,21 4,26 2,37 Z',
    fold: 'M28,8 C72,3 118,4 162,11 C118,9 72,7 28,8 Z M344,8 C388,4 434,5 478,11 C434,9 388,8 344,8 Z M624,8 C668,4 714,5 758,12 C714,10 668,8 624,8 Z',
    hi: 'M22,6 C68,2 114,3 158,8 M352,6 C396,3 442,4 486,9 M632,6 C676,3 722,4 766,10',
  },
];

const PRESETS = {
  sm: { variants: SM_VARIANTS, viewBox: '0 0 600 28', height: 22, className: 'xmas-snowcap-sm' },
  md: { variants: MD_VARIANTS, viewBox: '0 0 280 44', height: 34, className: 'xmas-snowcap-md' },
  lg: { variants: LG_VARIANTS, viewBox: '0 0 360 54', height: 42, className: 'xmas-snowcap-lg' },
  xl: { variants: XL_VARIANTS, viewBox: '0 0 900 46', height: 38, className: 'xmas-snowcap-xl' },
};

/**
 * Hand-crafted asymmetric snowdrift caps tailored per card category (sm / md / lg / xl)
 * plus a full-width rolling snow horizon bank (`size="bank"`).
 * Automatically hidden when CHRISTMAS_THEME_ENABLED is false.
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
          height="34"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--xmas-snow-top, #ffffff)" />
              <stop offset="52%" stopColor="var(--xmas-snow-mid, #edf3fa)" />
              <stop offset="100%" stopColor="var(--xmas-snow-shade, #bdd0e6)" />
            </linearGradient>
            <pattern id={patternId} width="340" height="34" patternUnits="userSpaceOnUse">
              {/* Soft sculpted icy shadow layer */}
              <path
                d="M0,20 C24,5 58,15 92,8 C130,0 168,14 206,7 C242,1 278,13 310,10 C324,9 334,14 340,20 L340,34 L0,34 Z"
                fill="var(--xmas-snow-deep, #94abc4)"
                opacity="0.4"
              />
              {/* Main billowing white snowbank */}
              <path
                d="M0,22 C22,8 56,16 90,9 C128,2 166,15 204,8 C240,2 276,14 308,11 C322,10 332,15 340,22 L340,34 L0,34 Z"
                fill={`url(#${gradId})`}
              />
            </pattern>
          </defs>
          <rect width="100%" height="34" fill={`url(#${patternId})`} />
        </svg>
      </div>
    );
  }

  // Upgrade wide md/lg panels seamlessly to the dedicated xl multi-drift set
  const effectiveKey = wide && (size === 'md' || size === 'lg') ? 'xl' : size;
  const preset = PRESETS[effectiveKey] || PRESETS.md;
  const art = preset.variants[Math.abs(variant) % preset.variants.length];
  const gradId = `xmas-snow-g-${uid}`;

  return (
    <div
      className={`xmas-snowcap ${preset.className} pointer-events-none select-none ${className}`}
      style={{ height: `${preset.height}px` }}
      aria-hidden="true"
    >
      <svg
        width="100%"
        height={preset.height}
        viewBox={preset.viewBox}
        preserveAspectRatio="none"
        className="xmas-snowcap-svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--xmas-snow-top, #ffffff)" />
            <stop offset="48%" stopColor="var(--xmas-snow-mid, #edf3fa)" />
            <stop offset="86%" stopColor="var(--xmas-snow-shade, #c4d5e9)" />
            <stop offset="100%" stopColor="var(--xmas-snow-deep, #94abc4)" />
          </linearGradient>
        </defs>

        {/* Layer 1: Main plush snowdrift mass */}
        <path
          d={art.body}
          fill={`url(#${gradId})`}
          stroke="var(--xmas-snow-edge, transparent)"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />

        {/* Layer 2: Cool icy-blue underside contour for sculpted volume */}
        <path
          d={art.shade}
          fill="var(--xmas-snow-deep, #94abc4)"
          opacity="0.52"
        />

        {/* Layer 3: Soft interior snow-fold ridges */}
        {art.fold && (
          <path
            d={art.fold}
            fill="var(--xmas-snow-deep, #94abc4)"
            opacity="0.28"
          />
        )}

        {/* Layer 4: Crisp sunny crest specular highlight */}
        {art.hi && (
          <path
            d={art.hi}
            fill="none"
            stroke="rgba(255, 255, 255, 0.92)"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.88"
          />
        )}
      </svg>
    </div>
  );
};

export default SnowCap;
