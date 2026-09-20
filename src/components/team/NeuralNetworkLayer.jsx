'use client';

import { useMemo } from 'react';
import { motion, useTransform } from 'framer-motion';
import {
  NETWORK, PALETTE, TIMELINE, buildNetwork, mapRange,
} from './brainScrollConfig';

/* One parallax band. Nearer bands (higher depth) travel further
   during the dive, which reads as flying through the field. */
function DepthBand({ progress, band, nodes, edges, reduced }) {
  const { diveStart, diveEnd, cardsEnd } = TIMELINE;

  /* Band rushes toward the viewer as we enter, then drifts slowly */
  const scale = useTransform(
    progress,
    [diveStart, diveEnd, cardsEnd],
    [0.62, 1, 1 + band.depth * 0.18],
  );

  /* Gentle lateral drift gives each band its own parallax */
  const x = useTransform(
    progress,
    [diveStart, cardsEnd],
    [0, band.depth * (band.depth > 0.8 ? -26 : 16)],
  );
  const y = useTransform(
    progress,
    [diveStart, cardsEnd],
    [0, band.depth * -18],
  );

  const style = reduced
    ? { opacity: 0.5 }
    : { scale, x, y, willChange: 'transform' };

  return (
    <motion.g style={style}>
      {edges.map((e) => (
        <line
          key={e.id}
          x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2}
          stroke={PALETTE.neural}
          strokeWidth={NETWORK.edgeWidth}
          strokeOpacity={e.opacity}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {nodes.map((n) => (
        <circle
          key={n.id}
          cx={n.x} cy={n.y} r={n.r}
          fill={PALETTE.neural}
          fillOpacity={n.opacity}
        />
      ))}
    </motion.g>
  );
}

/* ═══════════════════════════════════════════════════════════
   NEURAL NETWORK LAYER
   Seeded node field rendered as SVG in a 0..100 viewBox, split
   into parallax depth bands. Fades in as the brain dissolves.
══════════════════════════════════════════════════════════════ */
export default function NeuralNetworkLayer({ progress, isMobile, reduced }) {
  const { diveStart, diveEnd, finalEnd } = TIMELINE;

  const count = isMobile ? NETWORK.nodeCountMobile : NETWORK.nodeCount;

  /* Deterministic: same seed + count ⇒ identical graph every render */
  const { nodes, edges } = useMemo(() => buildNetwork(count), [count]);

  const bands = useMemo(
    () => NETWORK.depths.map((band) => ({
      band,
      nodes: nodes.filter((n) => n.depth === band.depth),
      edges: edges.filter((e) => e.depth === band.depth),
    })),
    [nodes, edges],
  );

  /* Appears as the brain crossfades out, holds through the cards */
  const opacity = useTransform(
    progress,
    mapRange([diveStart + (diveEnd - diveStart) * 0.35, diveEnd, finalEnd], [0, 1, 0.85]),
  );

  if (reduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: 'absolute', inset: 0,
        pointerEvents: 'none',
        opacity,
        willChange: 'opacity',
      }}
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        <defs>
          <radialGradient id="bsNodeGlow">
            <stop offset="0%"   stopColor={PALETTE.neural} stopOpacity="0.30" />
            <stop offset="100%" stopColor={PALETTE.neural} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Warm bloom sitting behind the field — deliberately faint
            so the stage stays an ivory/white world, not an amber one */}
        <circle
          cx="50"
          cy="48"
          r={NETWORK.bloomRadius}
          fill="url(#bsNodeGlow)"
          opacity={isMobile ? NETWORK.bloomOpacity * 0.7 : NETWORK.bloomOpacity}
        />

        {bands.map(({ band, nodes: bn, edges: be }) => (
          <DepthBand
            key={band.depth}
            progress={progress}
            band={band}
            nodes={bn}
            edges={be}
            reduced={reduced}
          />
        ))}
      </svg>
    </motion.div>
  );
}
