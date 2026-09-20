'use client';

import { useMemo, useRef, useSyncExternalStore } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import BrainLayer from './BrainLayer';
import NeuralNetworkLayer from './NeuralNetworkLayer';
import TeamCard, { PORTRAIT_FADE } from './TeamCard';
import {
  BRAIN_TEAM, PALETTE, SCROLL_HEIGHT_VH, TIMELINE, mapRange,
} from './brainScrollConfig';

const MOBILE_QUERY = '(max-width: 767px)';
const NARROW_QUERY = '(max-width: 1100px)';
const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';

/**
 * Subscribes to a media query through an external store — same
 * pattern the Argus hero uses. The server snapshot is `false`, so
 * the first client render always matches the server; the real value
 * arrives on hydration and only swaps animation parameters, never
 * layout, so there is no mismatch and no shift.
 */
function makeMediaStore(query) {
  return {
    subscribe(onChange) {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    },
    getSnapshot() {
      return window.matchMedia(query).matches;
    },
    getServerSnapshot() {
      return false;
    },
  };
}

function useMediaQuery(query) {
  const store = useMemo(() => makeMediaStore(query), [query]);
  return useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );
}

/* ═══════════════════════════════════════════════════════════
   INSIDE THE BRAIN
   A tall wrapper pins a full-viewport stage; a single scroll
   progress value (0 → 1) drives the brain, the neural field and
   all five member cards. Scrolling back up simply runs the same
   mapping in reverse.
══════════════════════════════════════════════════════════════ */
export default function BrainScrollTeam({ members = BRAIN_TEAM }) {
  const wrapperRef = useRef(null);
  const isMobile = useMediaQuery(MOBILE_QUERY);
  const isNarrow = useMediaQuery(NARROW_QUERY);
  const reduced = useMediaQuery(REDUCED_QUERY);

  /* Progress across the wrapper while the inner stage is pinned.
     Framer detaches its own listeners when this unmounts. */
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  });

  const { introEnd, zoomStart, zoomEnd, finalStart, finalEnd } = TIMELINE;

  /* Intro copy clears out as the camera starts moving */
  const introFade = [introEnd, zoomStart + (zoomEnd - zoomStart) * 0.35];
  const introOpacity = useTransform(scrollYProgress, mapRange(introFade, [1, 0]));
  const introY = useTransform(scrollYProgress, mapRange(introFade, [0, -28]));

  /* Closing caption for the resolved arc */
  const outroOpacity = useTransform(
    scrollYProgress,
    mapRange([finalStart, finalStart + (finalEnd - finalStart) * 0.6], [0, 1]),
  );

  /* ── Reduced motion: no pinning, no scroll binding ─────── */
  if (reduced) {
    return (
      <section
        aria-labelledby="brain-team-heading"
        style={{
          position: 'relative',
          padding: '80px 24px 96px',
          background: `linear-gradient(180deg, ${PALETTE.white} 0%, #FBFAF7 100%)`,
        }}
      >
        <div style={{ maxWidth: 1080, margin: '0 auto', textAlign: 'center' }}>
          <h2 id="brain-team-heading" className="sr-only">
            Inside the brain — the OneKByte Labs team
          </h2>
          <SectionHeading aria-hidden="true" />

          <div style={{ margin: '28px auto 48px', maxWidth: 520 }}>
            <BrainLayerStatic />
          </div>

          <ul
            style={{
              listStyle: 'none', margin: 0, padding: 0,
              display: 'grid', gap: 24,
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            }}
          >
            {members.map((m) => (
              <li key={m.name} style={{ textAlign: 'left' }}>
                <div
                  style={{
                    aspectRatio: '3 / 4',
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- kept consistent with the animated stage */}
                  <img
                    src={m.image}
                    alt={m.name}
                    width={300}
                    height={400}
                    loading="lazy"
                    decoding="async"
                    style={{
                      width: '100%', height: '100%',
                      objectFit: 'contain', objectPosition: 'bottom center', display: 'block',
                      maskImage: PORTRAIT_FADE,
                      WebkitMaskImage: PORTRAIT_FADE,
                    }}
                  />
                </div>
                <p style={{ margin: '12px 0 2px', fontSize: 15, fontWeight: 700, color: PALETTE.ink }}>
                  {m.name}
                </p>
                <p style={{ margin: 0, fontSize: 12, color: PALETTE.muted }}>{m.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  /* ── Full cinematic version ────────────────────────────── */
  return (
    <section
      ref={wrapperRef}
      aria-labelledby="brain-team-heading"
      style={{
        position: 'relative',
        height: `${SCROLL_HEIGHT_VH}vh`,
        background: `linear-gradient(180deg, ${PALETTE.white} 0%, #FCFBF8 50%, ${PALETTE.white} 100%)`,
      }}
    >
      {/* Screen-reader roster — the animated stage below is
          decorative, so the real list lives here and is always
          readable regardless of scroll position. */}
      <div className="sr-only">
        <h2 id="brain-team-heading">Inside the brain — the OneKByte Labs team</h2>
        <ul>
          {members.map((m) => (
            <li key={m.name}>
              {m.name} — {m.role}
            </li>
          ))}
        </ul>
      </div>

      <div
        style={{
          position: 'sticky', top: 0,
          height: '100vh',
          overflow: 'hidden',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >
        {/* Stage — every layer stacks inside this box */}
        <div style={{ position: 'absolute', inset: 0 }}>
          <BrainLayer progress={scrollYProgress} isMobile={isMobile} reduced={false} />
          <NeuralNetworkLayer progress={scrollYProgress} isMobile={isMobile} reduced={false} />

          {members.map((member, i) => (
            <TeamCard
              key={member.name}
              member={member}
              index={i}
              progress={scrollYProgress}
              isMobile={isMobile}
              isNarrow={isNarrow}
              priority={i === 0}
            />
          ))}
        </div>

        {/* Intro copy */}
        <motion.div
          style={{
            position: 'relative', zIndex: 2,
            textAlign: 'center', padding: '0 24px',
            opacity: introOpacity, y: introY,
            pointerEvents: 'none',
            willChange: 'transform, opacity',
          }}
        >
          <SectionHeading aria-hidden="true" />
          <ScrollHint />
        </motion.div>

        {/* Closing caption under the resolved arc */}
        <motion.p
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: 'clamp(28px, 7vh, 64px)',
            left: 0, right: 0,
            textAlign: 'center', margin: 0,
            fontSize: 11, fontWeight: 700,
            letterSpacing: '0.18em', textTransform: 'uppercase',
            color: PALETTE.muted, fontFamily: PALETTE.mono,
            opacity: outroOpacity,
            pointerEvents: 'none',
            willChange: 'opacity',
          }}
        >
          Five people. One network.
        </motion.p>
      </div>
    </section>
  );
}

/* ── Shared bits ─────────────────────────────────────────── */

function SectionHeading(props) {
  return (
    <div {...props}>
      <span
        style={{
          display: 'inline-block',
          fontSize: 10, fontWeight: 700,
          letterSpacing: '0.2em', textTransform: 'uppercase',
          color: PALETTE.neural, fontFamily: PALETTE.mono,
        }}
      >
        Inside the Brain
      </span>
    </div>
  );
}

function ScrollHint() {
  return (
    <div
      style={{
        marginTop: 26,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: 10,
      }}
    >
      <span
        style={{
          fontSize: 10, fontWeight: 700,
          letterSpacing: '0.18em', textTransform: 'uppercase',
          color: PALETTE.muted, fontFamily: PALETTE.mono,
        }}
      >
        Scroll to enter
      </span>
      <span
        style={{
          width: 1, height: 42,
          background: `linear-gradient(180deg, ${PALETTE.neural} 0%, transparent 100%)`,
          animation: 'brainScrollHint 2.2s ease-in-out infinite',
        }}
      />
    </div>
  );
}

function BrainLayerStatic() {
  return (
    <div style={{ position: 'relative' }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static fallback, sized by CSS */}
      <img
        src="/brain.png"
        alt="A softly lit, ivory illustration of a human brain"
        width={1200}
        height={674}
        style={{ width: '100%', height: 'auto', display: 'block' }}
      />
    </div>
  );
}
