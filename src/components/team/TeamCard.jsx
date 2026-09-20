'use client';

import { useState } from 'react';
import { motion, useTransform } from 'framer-motion';
import {
  CARD_MOTION, CARD_STAGING, PALETTE, TIMELINE, cardWindow, mapRange,
} from './brainScrollConfig';

/* The portraits are cut out to transparency, so the only lift they get
   is a drop-shadow that follows the silhouette. A box-shadow would draw
   a rectangle around the invisible frame — exactly the card we removed. */
const SHADOW_FLOAT = `drop-shadow(0 16px 20px rgba(${PALETTE.neuralRgb},0.30))`;
const SHADOW_FLOAT_HOVER = `drop-shadow(0 22px 26px rgba(${PALETTE.neuralRgb},0.40))`;

/* Softens the bottom crop so the subject dissolves instead of ending
   on a straight cut. */
export const PORTRAIT_FADE =
  'linear-gradient(to bottom, #000 0%, #000 82%, rgba(0,0,0,0.55) 93%, transparent 100%)';

/* ═══════════════════════════════════════════════════════════
   TEAM MEMBER
   Born out of a neuron, drawn to by a synapse, settled while it
   is the active member, then receded — still faintly present —
   until the closing arc pulls everyone back into focus.
══════════════════════════════════════════════════════════════ */
export default function TeamCard({ member, index, progress, isMobile, isNarrow, priority }) {
  const [hovered, setHovered] = useState(false);

  const stage = CARD_STAGING[index];
  const { start, emerged, handoff } = cardWindow(index);
  const { finalStart, finalEnd } = TIMELINE;

  /* The last member's hand-off coincides with the closing phase —
     nudge it back so the keyframe inputs stay strictly increasing. */
  const hold = Math.min(handoff, finalStart - 0.001);

  const settle = isMobile ? CARD_MOTION.mobileSettle : stage.settle;
  const final = isMobile ? stage.finalMobile : stage.final;

  let finalScale = CARD_MOTION.finalScale;
  if (isMobile) finalScale = CARD_MOTION.finalScaleMobile;
  else if (isNarrow) finalScale = CARD_MOTION.finalScaleNarrow;

  /* Offsets are expressed from the centre of the stage, in vw/vh */
  const fromX = stage.node.x - 50;
  const fromY = stage.node.y - 50;

  const keyframes = [start, emerged, hold, finalStart, finalEnd];

  const xRaw = useTransform(progress, keyframes, [
    fromX, settle.x, settle.x, settle.x, final.x,
  ]);
  const yRaw = useTransform(progress, keyframes, [
    fromY, settle.y, settle.y, settle.y, final.y,
  ]);
  const x = useTransform(xRaw, (v) => `${v}vw`);
  const y = useTransform(yRaw, (v) => `${v}vh`);

  const scale = useTransform(progress, keyframes, [
    CARD_MOTION.enterScale,
    CARD_MOTION.settleScale,
    CARD_MOTION.settleScale,
    CARD_MOTION.recedeScale,
    finalScale,
  ]);

  const opacity = useTransform(
    progress,
    mapRange(keyframes, [0, 1, 1, CARD_MOTION.recedeOpacity, 1]),
  );

  const rotate = useTransform(progress, keyframes, [
    stage.rot * 2.2, stage.rot, stage.rot, stage.rot * 0.6, stage.rot * 0.35,
  ]);

  /* Blur is the one non-transform property we animate. Kept to a
     narrow window and dropped entirely on mobile. */
  const blurRaw = useTransform(progress, keyframes, [
    CARD_MOTION.enterBlur, 0, 0, CARD_MOTION.recedeBlur, 0,
  ]);
  const filter = useTransform(blurRaw, (v) =>
    (isMobile || v < 0.15 ? 'none' : `blur(${v}px)`));

  /* Only the settled card should be hoverable */
  const pointerEvents = useTransform(opacity, (o) => (o > 0.9 ? 'auto' : 'none'));

  /* Synapse: drawn from the neuron to where the card comes to rest */
  const synapseLength = useTransform(progress, [start, emerged], [0, 1]);
  const synapseOpacity = useTransform(
    progress,
    mapRange([start, emerged, hold, finalStart], [0, 0.9, 0.5, 0]),
  );
  const toX = 50 + settle.x;
  const toY = 50 + settle.y;

  return (
    <>
      {/* ── Synapse line ───────────────────────────────── */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{
          position: 'absolute', inset: 0,
          width: '100%', height: '100%',
          pointerEvents: 'none',
          opacity: synapseOpacity,
          willChange: 'opacity',
        }}
      >
        <motion.path
          d={`M ${stage.node.x} ${stage.node.y} L ${toX} ${toY}`}
          stroke={PALETTE.neural}
          strokeWidth={1.6}
          strokeLinecap="round"
          fill="none"
          vectorEffect="non-scaling-stroke"
          style={{ pathLength: synapseLength }}
        />
      </motion.svg>

      {/* The neuron it sprang from. Drawn as an element rather than
          an SVG circle because the synapse canvas is stretched to the
          stage (preserveAspectRatio="none"), which would squash a
          circle into an ellipse. */}
      <motion.span
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: `${stage.node.x}%`,
          top: `${stage.node.y}%`,
          width: 9, height: 9,
          marginLeft: -4.5, marginTop: -4.5,
          borderRadius: '50%',
          background: PALETTE.neural,
          boxShadow: `0 0 10px 2px rgba(${PALETTE.neuralRgb},0.45)`,
          pointerEvents: 'none',
          opacity: synapseOpacity,
          willChange: 'opacity',
        }}
      />

      {/* ── Card ───────────────────────────────────────── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '50%', top: '50%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }}
      >
        <motion.div
          onHoverStart={() => setHovered(true)}
          onHoverEnd={() => setHovered(false)}
          style={{
            x, y, scale, rotate, opacity, filter, pointerEvents,
            willChange: 'transform, opacity',
          }}
        >
          <div
            style={{
              width: isMobile ? 'min(58vw, 236px)' : 'clamp(190px, 16vw, 244px)',
              textAlign: 'center',
            }}
          >
            {/* Portrait on its own — no frame, no background. The fixed
                ratio only reserves space so nothing shifts on load.
                The shadow sits on the wrapper so it is cast by the
                already-faded silhouette rather than the raw crop. */}
            <div
              style={{
                aspectRatio: '3 / 4',
                filter: hovered ? SHADOW_FLOAT_HOVER : SHADOW_FLOAT,
                transition: 'filter 260ms ease',
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- animated transform layer; next/image's wrapper fights the stage transform */}
              <img
                src={member.image}
                alt={member.name}
                width={300}
                height={400}
                loading={priority ? 'eager' : 'lazy'}
                fetchPriority={priority ? 'high' : 'auto'}
                decoding="async"
                style={{
                  width: '100%', height: '100%',
                  objectFit: 'contain', objectPosition: 'bottom center',
                  display: 'block',
                  /* The source photos are cropped at the chest, so without
                     this the subject ends on a hard horizontal line. */
                  maskImage: PORTRAIT_FADE,
                  WebkitMaskImage: PORTRAIT_FADE,
                }}
              />
            </div>

            <p
              style={{
                margin: '16px 0 5px',
                fontSize: 17, fontWeight: 700,
                letterSpacing: '-0.015em', lineHeight: 1.2,
                color: PALETTE.ink,
              }}
            >
              {member.name}
            </p>
            <p
              style={{
                margin: 0,
                fontSize: 11.5, lineHeight: 1.45,
                letterSpacing: '0.04em',
                color: PALETTE.muted,
              }}
            >
              {member.role}
            </p>
          </div>
        </motion.div>
      </div>
    </>
  );
}
