'use client';

import Link from 'next/link';
import BrainScrollTeam from '@/components/team/BrainScrollTeam';

/* ═══════════════════════════════════════════════════════════
   NEUMORPHIC DESIGN TOKENS
   Identical to /portfolio and /solutions so the team page reads
   as the same surface: warm #FAF9F6 canvas, orange accent,
   soft dual shadow.
══════════════════════════════════════════════════════════════ */
const NEU = {
  bg:        '#FAF9F6',
  bgDeep:    '#F0EDE7',
  orange:    '#FF6B00',
  charcoal:  '#1A1A1A',
  muted:     'rgba(90,65,54,0.62)',

  raised: [
    '8px 8px 18px rgba(163,177,198,0.42)',
    '-8px -8px 18px rgba(255,255,255,0.92)',
  ].join(', '),

  raisedHov: [
    '12px 12px 26px rgba(163,177,198,0.48)',
    '-12px -12px 26px rgba(255,255,255,0.96)',
  ].join(', '),

  inset: [
    'inset 5px 5px 11px rgba(163,177,198,0.36)',
    'inset -5px -5px 11px rgba(255,255,255,0.90)',
  ].join(', '),

  insetSm: [
    'inset 3px 3px 7px rgba(163,177,198,0.30)',
    'inset -3px -3px 7px rgba(255,255,255,0.88)',
  ].join(', '),

  mono: 'Geist Mono, Geist, monospace',
};

/* ═══════════════════════════════════════════════════════════
   PAGE
══════════════════════════════════════════════════════════════ */
export default function TeamPage() {
  return (
    <>
      <main style={{ background: NEU.bg }}>

        {/* ══════════ HERO ═════════════════════════════════ */}
        <section style={{
          minHeight: '56vh',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '140px 24px 64px',
          position: 'relative', overflow: 'hidden',
        }}>
          {/* Blueprint grid */}
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            backgroundImage: [
              'linear-gradient(to right,  rgba(0,0,0,0.040) 1px, transparent 1px)',
              'linear-gradient(to bottom, rgba(0,0,0,0.040) 1px, transparent 1px)',
            ].join(', '),
            backgroundSize: '40px 40px',
          }} />
          {/* Orange radial glow */}
          <div style={{
            position: 'absolute', top: '-20%', left: '50%', transform: 'translateX(-50%)',
            width: '60vw', height: '60vw', pointerEvents: 'none',
            background: 'radial-gradient(circle, rgba(255,107,0,0.065) 0%, transparent 65%)',
            filter: 'blur(70px)',
          }} />

          <div className="fade-up" style={{ textAlign: 'center', maxWidth: 720, position: 'relative', zIndex: 1 }}>
            <h1 style={{
              fontSize: 'clamp(34px, 5.5vw, 60px)',
              fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
              fontWeight: 400, color: NEU.charcoal,
              letterSpacing: '-0.01em', lineHeight: 1.1,
              margin: '0 0 18px 0',
            }}>
              The Brains Behind{' '}
              <span style={{ color: NEU.orange }}>OneKByte Labs.</span>
            </h1>

            <p style={{
              fontSize: 17, color: NEU.muted,
              lineHeight: 1.75, maxWidth: 560,
              margin: '24px auto 0',
            }}>
              A small team of forward deployed engineers.
            </p>
          </div>
        </section>

        {/* ══════════ INSIDE THE BRAIN ═════════════════════ */}
        <BrainScrollTeam />

        {/* ══════════ CTA ══════════════════════════════════ */}
        <section style={{ padding: '56px 24px 96px', background: NEU.bg }}>
          <div style={{
            maxWidth: 740, margin: '0 auto',
            background: NEU.bg,
            borderRadius: 32,
            padding: 'clamp(32px, 5vw, 60px) clamp(20px, 6vw, 48px)',
            textAlign: 'center',
            boxShadow: NEU.raised,
          }}>
            <span style={{
              display: 'inline-block',
              background: NEU.bg, borderRadius: 9999,
              padding: '5px 18px', marginBottom: 20,
              boxShadow: NEU.insetSm,
              fontSize: 10, fontWeight: 800,
              color: NEU.orange, fontFamily: NEU.mono,
              letterSpacing: '0.10em', textTransform: 'uppercase',
            }}>
              Want to build with us?
            </span>

            <h2 style={{
              fontSize: 'clamp(22px, 3vw, 36px)', fontWeight: 700,
              color: NEU.charcoal, margin: '0 0 14px 0',
            }}>
              We&rsquo;re a small team.<br />Every conversation reaches a founder.
            </h2>
            <p style={{
              fontSize: 15, color: NEU.muted,
              maxWidth: 460, margin: '0 auto 36px', lineHeight: 1.78,
            }}>
              Whether you&rsquo;re looking to deploy, partner, or join the team —
              reach out and you&rsquo;ll hear directly from us.
            </p>

            <Link href="/contact" style={{ textDecoration: 'none' }}>
              <span style={{
                display: 'inline-block',
                background: NEU.bg, color: NEU.orange,
                fontWeight: 800, fontSize: 13,
                padding: '14px 36px', borderRadius: 9999,
                letterSpacing: '0.08em', textTransform: 'uppercase',
                boxShadow: NEU.raised,
                transition: 'box-shadow 220ms ease',
                fontFamily: NEU.mono, cursor: 'pointer',
              }}>
                Get in Touch →
              </span>
            </Link>
          </div>
        </section>

      </main>

      <style>{`
        @keyframes neuShimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        @media (max-width: 640px) {
          .fade-up[style] { }
        }
      `}</style>
    </>
  );
}
