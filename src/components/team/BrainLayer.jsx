'use client';

import { motion, useTransform } from 'framer-motion';
import { CAMERA, PALETTE, TIMELINE, mapRange } from './brainScrollConfig';

/* ═══════════════════════════════════════════════════════════
   BRAIN LAYER
   brain.png is the hero layer itself — never a redrawn
   approximation. Scroll drives scale + tilt; a duplicate copy
   in `screen` blend mode blooms the amber sulci as we push in,
   then the whole layer crossfades and blurs into the network.
══════════════════════════════════════════════════════════════ */
export default function BrainLayer({ progress, isMobile, reduced }) {
  const { introEnd, zoomStart, zoomEnd, diveStart, diveEnd } = TIMELINE;

  const scaleZoom = isMobile ? CAMERA.scaleZoomMobile : CAMERA.scaleZoom;
  const scaleDive = isMobile ? CAMERA.scaleDiveMobile : CAMERA.scaleDive;

  /* 1 → 1.6 during the zoom, then a steep push to ~7x on the dive */
  const scale = useTransform(
    progress,
    [zoomStart, zoomEnd, diveEnd],
    [CAMERA.scaleIntro, scaleZoom, scaleDive],
  );

  /* Depth tilt — settles back toward flat as we enter the folds */
  const rotateY = useTransform(
    progress,
    [zoomStart, zoomEnd, diveEnd],
    [0, isMobile ? CAMERA.tiltY * 0.5 : CAMERA.tiltY, 0],
  );
  const rotateX = useTransform(
    progress,
    [zoomStart, zoomEnd, diveEnd],
    [0, isMobile ? CAMERA.tiltX * 0.5 : CAMERA.tiltX, 0],
  );

  /* Hold full opacity through the zoom, dissolve during the dive */
  const opacity = useTransform(
    progress,
    mapRange([zoomEnd, diveStart + (diveEnd - diveStart) * 0.55, diveEnd], [1, 0.72, 0]),
  );

  /* Blur only at the very end of the dive — cheap for most of the scroll */
  const blurPx = useTransform(
    progress,
    [diveStart, diveEnd],
    [0, isMobile ? 10 : 22],
  );
  const filter = useTransform(blurPx, (v) => (v < 0.1 ? 'none' : `blur(${v}px)`));

  /* Sulci glow: the amber creases bloom as the camera closes in */
  const glowOpacity = useTransform(
    progress,
    mapRange([introEnd, zoomEnd, diveStart + (diveEnd - diveStart) * 0.6], [0, 0.85, 0]),
  );

  /* Halo behind the brain widens slightly with the push-in */
  const haloScale = useTransform(progress, [zoomStart, diveEnd], [1, 2.4]);
  const haloOpacity = useTransform(
    progress,
    mapRange([zoomStart, zoomEnd, diveEnd], [0.7, 0.95, 0]),
  );

  /* Reduced motion: a still, centred brain with no scroll binding */
  if (reduced) {
    return (
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- transform layer, next/image wrapper interferes */}
        <img
          src="/brain.png"
          alt=""
          width={1200}
          height={674}
          style={{ width: 'min(78vw, 720px)', height: 'auto', display: 'block' }}
        />
      </div>
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        pointerEvents: 'none',
        perspective: 1400,
        opacity,
        willChange: 'opacity',
      }}
    >
      {/* Soft diffuse halo on the white canvas */}
      <motion.div
        style={{
          position: 'absolute',
          width: 'min(92vw, 900px)',
          aspectRatio: '1 / 1',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${PALETTE.shadow}55 0%, ${PALETTE.shadow}22 42%, transparent 68%)`,
          filter: 'blur(48px)',
          scale: haloScale,
          opacity: haloOpacity,
          willChange: 'transform, opacity',
        }}
      />

      {/* The brain itself */}
      <motion.div
        style={{
          position: 'relative',
          width: 'min(82vw, 780px)',
          transformOrigin: CAMERA.origin,
          transformStyle: 'preserve-3d',
          scale,
          rotateX,
          rotateY,
          filter,
          willChange: 'transform',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- animated transform layer; next/image adds a wrapper that breaks transform-origin */}
        <img
          src="/brain.png"
          alt=""
          width={1200}
          height={674}
          fetchPriority="high"
          style={{ width: '100%', height: 'auto', display: 'block' }}
        />

        {/* Amber sulci bloom — same art, screen-blended, to lift
            the warm glow already baked into the creases */}
        <motion.img
          src="/brain.png"
          alt=""
          width={1200}
          height={674}
          aria-hidden="true"
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: 'auto', display: 'block',
            mixBlendMode: 'screen',
            filter: `saturate(2.2) brightness(1.12) blur(${isMobile ? 2 : 3}px)`,
            opacity: glowOpacity,
            willChange: 'opacity',
          }}
        />
      </motion.div>
    </motion.div>
  );
}
