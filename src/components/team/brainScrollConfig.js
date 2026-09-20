/* ═══════════════════════════════════════════════════════════
   BRAIN SCROLL — CONFIGURATION
   Every tunable number for the "Inside the Brain" section lives
   here. Tweak timing, zoom levels and card placement from this
   file alone; the components read from it and never hard-code.
══════════════════════════════════════════════════════════════ */

import { transform } from 'framer-motion';

/**
 * Maps a scroll value through a range as a plain function.
 *
 * Framer Motion accelerates simple two-point scroll-linked ranges
 * by handing them to a native ScrollTimeline animation, and that
 * path mis-renders a *descending* range such as [1, 0] — the
 * element ends up ramping back up instead of fading out, with the
 * WAAPI animation overriding the inline style. Passing a function
 * keeps interpolation on the JS path, where the range is honoured
 * (and still clamped at both ends).
 */
export const mapRange = (inputRange, outputRange) =>
  (v) => transform(v, inputRange, outputRange);

/* ─── Palette ──────────────────────────────────────────────
   Mirrors the --color-* tokens added to globals.css @theme. */
export const PALETTE = {
  ivory:   'var(--color-ivory, #F4EFE6)',
  white:   'var(--color-brain-white, #FFFFFF)',
  shadow:  'var(--color-brain-shadow, #D9D4CA)',
  amber:   'var(--color-glow-amber, #F5C56B)',
  /* The network uses a neutral grey: amber on an ivory/white stage
     was too low-contrast to read as connected nodes. */
  neural:  'var(--color-neural, #6B7280)',
  neuralRgb: '107,114,128',
  ink:     '#1A1A1A',
  muted:   'rgba(90,65,54,0.62)',
  mono:    'Geist Mono, Geist, monospace',
};

/* Total scroll distance of the pinned section. Raise for a
   slower, more cinematic journey; lower to tighten it. */
export const SCROLL_HEIGHT_VH = 600;

/* ─── Master timeline (all values are 0..1 scroll progress) ─ */
export const TIMELINE = {
  introStart:   0.00,
  introEnd:     0.05,

  zoomStart:    0.05,   // brain scales up + tilts
  zoomEnd:      0.25,

  diveStart:    0.25,   // camera punches into the cortex
  diveEnd:      0.45,

  cardsStart:   0.45,   // members appear one by one
  cardsEnd:     0.95,

  finalStart:   0.95,   // all five resolve into the arc
  finalEnd:     1.00,
};

/* ─── Camera / zoom levels ─────────────────────────────────
   scaleIntro → scaleZoom happens during the zoom phase,
   scaleZoom → scaleDive during the dive phase. */
export const CAMERA = {
  scaleIntro: 1,
  scaleZoom:  1.6,
  scaleDive:  7.2,

  tiltY:      -13,   // deg rotateY at the end of the zoom phase
  tiltX:      7,     // deg rotateX at the end of the zoom phase

  /* transform-origin for the dive — aimed at the cortex, a
     little right + above centre so we enter the folds. */
  origin:     '54% 44%',

  /* Mobile keeps the same story but a gentler push so the
     brain never overflows a narrow viewport. */
  scaleZoomMobile: 1.35,
  scaleDiveMobile: 4.6,
};

/* ─── Neural network generation ────────────────────────────
   Seeded so the node field is byte-identical on server and
   client (no hydration mismatch, no reshuffle on re-render). */
export const NETWORK = {
  seed:            20260920,
  nodeCount:       64,
  nodeCountMobile: 26,
  maxEdgeDist:     26,   // in viewBox units (0..100)
  maxEdgesPerNode: 3,

  /* Three parallax bands. `depth` scales how far a band
     travels during the dive — far nodes drift less.
     Radii are in viewBox units; the 0..100 box is scaled to
     cover the viewport (~14x at 1440px wide), so these stay
     small — roughly 3-10px of rendered neuron. */
  depths: [
    { depth: 0.35, radius: 0.16, opacity: 0.42 },
    { depth: 0.70, radius: 0.24, opacity: 0.68 },
    { depth: 1.15, radius: 0.34, opacity: 0.95 },
  ],

  /* Line weight in screen px (strokes don't scale with the viewBox) */
  edgeWidth:      1.1,
  edgeOpacityMax: 0.55,

  /* Warm bloom behind the field — kept faint so the world stays
     ivory/white rather than washing the screen. */
  bloomRadius:  26,
  bloomOpacity: 0.16,
};

/* ─── Team roster ──────────────────────────────────────────
   Single typed array — edit names/roles/images/order here. */

/**
 * @typedef  {Object} TeamMember
 * @property {number} order   1-based reveal order
 * @property {string} name
 * @property {string} role
 * @property {string} image   path under /public
 */

/** @type {TeamMember[]} */
export const BRAIN_TEAM = [
  /* The -cutout files are the same portraits with the studio backdrop
     knocked out to transparency, so the subjects float on the stage
     instead of sitting inside a white rectangle. The originals are kept
     alongside them. */
  { order: 1, name: 'Aniket Yadav',     role: 'Co-founder & CEO',               image: '/team/aniket-photo-cutout.png' },
  { order: 2, name: 'Aditya Singh',     role: 'Chief Technical Officer',        image: '/team/aditya-photo-cutout.png' },
  { order: 3, name: 'Aniket Kag',       role: 'Co-founder & Chief AI Engineer', image: '/team/kag-image-cutout.png' },
  { order: 4, name: 'Sharad Polchkal',  role: 'Founding Engineer',              image: '/team/sharad-image-cutout.png' },
  { order: 5, name: 'Aditya Raj Gupta', role: 'Founding Engineer',              image: '/team/adityaraj-photo-cutout.png' },
];

/* ─── Per-card staging ─────────────────────────────────────
   `node`   : the neuron the card is born from (% of viewport)
   `settle` : where the card rests while it is the active one
   `final`  : its slot in the closing arc
   `rot`    : slight rotation so the group feels hand-placed
   All positions are % offsets from the centre of the stage. */
/* `finalMobile` breaks the arc into two rows (3 over 2). A single
   row of five cannot clear 390px now that the portraits float
   without an opaque card behind them.

   The closing arc is ordered by seniority radiating out from the
   centre — the CEO holds the middle slot, the other two founders
   flank him, and the founding engineers take the outer slots. That
   is independent of the reveal order, which still runs 1 → 5. */
export const CARD_STAGING = [
  // 1 — Aniket Yadav · centre
  { node: { x: 38, y: 40 }, settle: { x: -22, y: -6 },  final: { x:   0, y: -6 }, finalMobile: { x:   0, y: -19 }, rot: -1.6 },
  // 2 — Aditya Singh · inner left
  { node: { x: 63, y: 34 }, settle: { x:  22, y: -10 }, final: { x: -17, y: -3 }, finalMobile: { x: -28, y: -19 }, rot:  2.8 },
  // 3 — Aniket Kag · inner right
  { node: { x: 47, y: 62 }, settle: { x:   0, y:  8 },  final: { x:  17, y: -3 }, finalMobile: { x:  28, y: -19 }, rot: -2.2 },
  // 4 — Sharad Polchkal · outer left
  { node: { x: 30, y: 60 }, settle: { x: -24, y:  6 },  final: { x: -34, y:  4 }, finalMobile: { x: -14, y:  13 }, rot:  3.4 },
  // 5 — Aditya Raj Gupta · outer right
  { node: { x: 68, y: 58 }, settle: { x:  24, y:  2 },  final: { x:  34, y:  4 }, finalMobile: { x:  14, y:  13 }, rot: -2.4 },
];

/* Card motion constants — the shape of one member's life. */
export const CARD_MOTION = {
  emergeFraction: 0.45,  // share of a member's slot spent emerging
  enterScale:     0.6,
  settleScale:    1,
  recedeScale:    0.78,
  /* Small enough that five cards sit side by side in the closing
     arc without colliding. The arc's x spread is a fixed share of
     the viewport, so narrower screens need a smaller card. */
  finalScale:       0.78,
  finalScaleNarrow: 0.62,   // ≤1100px
  finalScaleMobile: 0.44,   // ≤767px, laid out as 3 over 2

  enterBlur:      10,    // px
  recedeBlur:     3.5,
  recedeOpacity:  0.42,

  /* Mobile: cards stack centred, no lateral spread. */
  mobileSettle:   { x: 0, y: 0 },
  mobileFinalGapY: 0,
};

/* Length of one member's slot on the master timeline. */
export const CARD_SLOT =
  (TIMELINE.cardsEnd - TIMELINE.cardsStart) / BRAIN_TEAM.length;

/* ─── Seeded PRNG (mulberry32) ─────────────────────────────
   Deterministic across server + client renders. */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function rand() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* Math.sin/Math.cos are only implementation-defined to within an
   ULP, so Node and the browser can disagree on the final digit —
   which React reports as a hydration mismatch. Rounding every
   generated number to a fixed precision makes the markup
   byte-identical on both sides (and trims the DOM payload). */
const round = (v, places = 3) => {
  const f = 10 ** places;
  return Math.round(v * f) / f;
};

/**
 * Build the neuron field + its edges. Pure and deterministic:
 * same seed + count always yields the same graph, on the server
 * and in the browser alike.
 * Coordinates are in a 0..100 viewBox space.
 */
export function buildNetwork(nodeCount, seed = NETWORK.seed) {
  const rand = mulberry32(seed);
  const bands = NETWORK.depths;

  const nodes = Array.from({ length: nodeCount }, (_, i) => {
    const band = bands[i % bands.length];
    /* Push nodes away from dead-centre so the cards, which sit
       mid-stage, never fight the densest part of the field. */
    const angle = rand() * Math.PI * 2;
    const dist = 12 + rand() * 40;
    return {
      id: i,
      x: round(50 + Math.cos(angle) * dist * (1 + rand() * 0.35)),
      y: round(50 + Math.sin(angle) * dist * (0.72 + rand() * 0.3)),
      r: round(band.radius * (0.7 + rand() * 0.6)),
      depth: band.depth,
      opacity: round(band.opacity * (0.75 + rand() * 0.35)),
      /* phase offsets the idle twinkle so nodes don't pulse in unison */
      phase: round(rand() * 4),
    };
  });

  const edges = [];
  for (let i = 0; i < nodes.length; i += 1) {
    const a = nodes[i];
    let made = 0;
    for (let j = i + 1; j < nodes.length && made < NETWORK.maxEdgesPerNode; j += 1) {
      const b = nodes[j];
      /* Only wire nodes that share a depth band — keeps the
         parallax layers visually separable. */
      if (b.depth !== a.depth) continue;
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < NETWORK.maxEdgeDist) {
        edges.push({
          id: `${i}-${j}`,
          x1: a.x, y1: a.y, x2: b.x, y2: b.y,
          depth: a.depth,
          opacity: round(Math.max(0.16, (1 - d / NETWORK.maxEdgeDist) * NETWORK.edgeOpacityMax)),
        });
        made += 1;
      }
    }
  }

  return { nodes, edges };
}

/**
 * The scroll window for one member: when they emerge, when they
 * are fully settled, and when the next member displaces them.
 */
export function cardWindow(index) {
  const start = TIMELINE.cardsStart + index * CARD_SLOT;
  const emerged = start + CARD_SLOT * CARD_MOTION.emergeFraction;
  const handoff = start + CARD_SLOT;
  return { start, emerged, handoff };
}
