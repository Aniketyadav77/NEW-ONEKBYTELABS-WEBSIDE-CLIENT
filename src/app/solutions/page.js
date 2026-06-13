'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { sectors } from '@/components/solutions/sectorData';

/* ═══════════════════════════════════════════════════════════
   NEUMORPHIC DESIGN TOKENS
   Background: #FAF9F6  (warm canvas — identical to all cards)
   Shadow light: rgba(255,255,255,0.92) — top-left highlight
   Shadow dark:  rgba(163,177,198,0.42) — bottom-right depth
══════════════════════════════════════════════════════════════ */
const NEU = {
  bg:        '#FAF9F6',
  bgDeep:    '#F0EDE7',          /* slightly darker for alt sections  */
  orange:    '#FF6B00',
  orangeDim: 'rgba(255,107,0,0.06)',
  orangeBdr: 'rgba(255,107,0,0.15)',
  charcoal:  '#1A1A1A',
  muted:     'rgba(90,65,54,0.62)',

  /* raised element — casts soft outer shadow */
  raised: [
    '8px 8px 18px rgba(163,177,198,0.42)',
    '-8px -8px 18px rgba(255,255,255,0.92)',
  ].join(', '),

  raisedHov: [
    '12px 12px 26px rgba(163,177,198,0.48)',
    '-12px -12px 26px rgba(255,255,255,0.96)',
  ].join(', '),

  /* pressed / inset — "dug into" the surface */
  inset: [
    'inset 5px 5px 11px rgba(163,177,198,0.36)',
    'inset -5px -5px 11px rgba(255,255,255,0.90)',
  ].join(', '),

  /* subtle inset used for icon wells */
  insetSm: [
    'inset 3px 3px 7px rgba(163,177,198,0.30)',
    'inset -3px -3px 7px rgba(255,255,255,0.88)',
  ].join(', '),
};

/* ─── Sector icon SVG ─────────────────────────────────────── */
function SectorIcon({ name, color = NEU.orange, size = 20 }) {
  const p = {
    width: size, height: size,
    viewBox: '0 0 24 24', fill: 'none',
    stroke: color, strokeWidth: 1.8,
    strokeLinecap: 'round', strokeLinejoin: 'round',
  };
  switch (name) {
    case 'gem':
      return <svg {...p}><polygon points="6 3 18 3 22 9 12 22 2 9"/><line x1="2" y1="9" x2="22" y2="9"/><line x1="12" y1="3" x2="6" y2="9"/><line x1="12" y1="3" x2="18" y2="9"/></svg>;
    case 'graduation-cap':
      return <svg {...p}><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>;
    case 'landmark':
      return <svg {...p}><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>;
    case 'building-2':
      return <svg {...p}><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>;
    case 'shield':
      return <svg {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
    case 'heart-handshake':
      return <svg {...p}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66"/><path d="m18 15-2-2"/><path d="m15 18-2-2"/></svg>;
    default:
      return <svg {...p}><circle cx="12" cy="12" r="10"/></svg>;
  }
}

/* ═══════════════════════════════════════════════════════════
   NEUMORPHIC IMAGE WELL
   The image is "pressed into" the card surface — inset shadow
   on all four sides gives the illusion of a recessed screen.
══════════════════════════════════════════════════════════════ */
function NeuImageWell({ src, alt, accent }) {
  const [loaded, setLoaded] = useState(false);

  return (
    /* Outer concave trough — deepest inset layer */
    <div style={{
      borderRadius: 18,
      padding: 10,
      background: NEU.bg,
      boxShadow: NEU.inset,
    }}>
      {/* Mid ring — slightly tighter radius, convex rim effect */}
      <div style={{
        borderRadius: 12,
        padding: 4,
        background: NEU.bg,
        boxShadow: [
          '3px 3px 8px rgba(163,177,198,0.28)',
          '-3px -3px 8px rgba(255,255,255,0.85)',
        ].join(', '),
      }}>
        {/* Inner image container */}
        <div style={{
          borderRadius: 9,
          overflow: 'hidden',
          height: 200,
          position: 'relative',
          background: NEU.bgDeep,
          boxShadow: [
            'inset 2px 2px 6px rgba(163,177,198,0.35)',
            'inset -2px -2px 6px rgba(255,255,255,0.70)',
          ].join(', '),
        }}>
          {/* Actual image */}
          <img
            src={src}
            alt={alt}
            onLoad={() => setLoaded(true)}
            style={{
              width: '100%', height: '100%',
              objectFit: 'cover', display: 'block',
              opacity: loaded ? 1 : 0,
              transition: 'opacity 500ms ease',
            }}
          />

          {/* Skeleton shimmer while loading */}
          {!loaded && (
            <div style={{
              position: 'absolute', inset: 0,
              background: `linear-gradient(
                90deg,
                ${NEU.bgDeep} 0%,
                rgba(255,255,255,0.55) 50%,
                ${NEU.bgDeep} 100%
              )`,
              backgroundSize: '300% 100%',
              animation: 'neuShimmer 1.6s ease infinite',
            }} />
          )}

          {/* Soft vignette overlay — dims corners for depth */}
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(163,177,198,0.22) 100%)',
          }} />

          {/* Live indicator dot — top-right */}
          <div style={{
            position: 'absolute', top: 10, right: 11,
            display: 'flex', alignItems: 'center', gap: 5,
            background: 'rgba(250,249,246,0.72)',
            backdropFilter: 'blur(6px)',
            borderRadius: 9999, padding: '3px 8px',
            boxShadow: [
              '2px 2px 5px rgba(163,177,198,0.28)',
              '-2px -2px 5px rgba(255,255,255,0.90)',
            ].join(', '),
          }}>
            <span style={{
              width: 6, height: 6, borderRadius: '50%',
              background: accent,
              boxShadow: `0 0 5px ${accent}`,
              animation: 'neuBlink 2.2s ease-in-out infinite',
            }} />
            <span style={{
              fontSize: 8, fontWeight: 800,
              color: NEU.charcoal, opacity: 0.55,
              fontFamily: 'Geist Mono, monospace',
              letterSpacing: '0.10em',
            }}>LIVE</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   SECTOR CARD  — full neumorphic raised card
══════════════════════════════════════════════════════════════ */
function SectorCard({ sector }) {
  const [hov, setHov] = useState(false);

  return (
    <Link href={sector.slug} style={{ textDecoration: 'none', display: 'block' }}>
      <article
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          background: NEU.bg,
          borderRadius: 24,
          padding: 24,
          cursor: 'pointer',
          transition: 'all 320ms cubic-bezier(0.22, 1, 0.36, 1)',
          boxShadow: hov ? NEU.raisedHov : NEU.raised,
          transform: hov ? 'translateY(-7px)' : 'translateY(0)',
          /* No border — true neumorphism has no border */
          border: 'none',
          outline: 'none',
        }}
      >
        {/* ── Image well (the "recessed screen") ──────── */}
        <NeuImageWell
          src={sector.galleryImages?.[0]?.url || sector.heroImage}
          alt={sector.name}
          accent={sector.accent}
        />

        {/* ── Card body ───────────────────────────────── */}
        <div style={{ marginTop: 22 }}>

          {/* Icon + descriptor row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
            {/* Neumorphic icon pill — convex raised circle */}
            <div style={{
              width: 42, height: 42, borderRadius: 12,
              background: NEU.bg,
              boxShadow: NEU.raised,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <SectorIcon name={sector.icon} color={NEU.orange} size={19} />
            </div>

            {/* Descriptor — label caps, orange */}
            <span style={{
              fontSize: 10, fontWeight: 800,
              textTransform: 'uppercase', letterSpacing: '0.11em',
              color: NEU.orange,
              fontFamily: 'Geist Mono, monospace',
            }}>
              {sector.descriptor}
            </span>
          </div>

          {/* Name */}
          <h3 style={{
            fontSize: 19, fontWeight: 800,
            color: NEU.charcoal,
            margin: '0 0 10px 0', lineHeight: 1.2,
          }}>
            {sector.name}
          </h3>

          {/* Problem teaser */}
          <p style={{
            fontSize: 13, color: NEU.muted,
            lineHeight: 1.68, margin: '0 0 18px 0',
          }}>
            {sector.problem}
          </p>

          {/* Chips — neumorphic inset pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 22 }}>
            {sector.chips.map((chip) => (
              <span key={chip} style={{
                background: NEU.bg,
                borderRadius: 9999,
                padding: '5px 13px',
                fontSize: 10, fontWeight: 700,
                color: NEU.orange,
                fontFamily: 'Geist Mono, monospace',
                letterSpacing: '0.06em',
                /* Inset — the chip is "pressed into" the card */
                boxShadow: NEU.insetSm,
              }}>
                {chip}
              </span>
            ))}
          </div>

          {/* Divider groove */}
          <div style={{
            height: 1, marginBottom: 18,
            /* Two-line trick for neumorphic divider */
            background: 'linear-gradient(to right, rgba(163,177,198,0.30), rgba(163,177,198,0.10), rgba(163,177,198,0.30))',
            boxShadow: '0 1px 0 rgba(255,255,255,0.90)',
          }} />

          {/* CTA row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{
              fontSize: 11, fontWeight: 800,
              color: NEU.orange,
              fontFamily: 'Geist Mono, monospace',
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              display: 'flex', alignItems: 'center', gap: 6,
            }}>
              View Solution
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                stroke={NEU.orange} strokeWidth="2.5"
                strokeLinecap="round" strokeLinejoin="round"
                style={{ transform: hov ? 'translateX(4px)' : 'none', transition: 'transform 220ms ease' }}>
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </span>

            {/* Arrow button — pressed when hovered, raised when not */}
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: hov ? NEU.orange : NEU.bg,
              transition: 'all 280ms ease',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: hov
                ? `3px 3px 8px rgba(163,177,198,0.38), -3px -3px 8px rgba(255,255,255,0.90), 0 0 0 2px ${NEU.orange}`
                : NEU.raised,
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke={hov ? '#fff' : NEU.orange} strokeWidth="2.5"
                strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}

/* ═══════════════════════════════════════════════════════════
   PAGE
══════════════════════════════════════════════════════════════ */
export default function SolutionsPage() {
  const [mounted, setMounted] = useState(false);
  const lineRef = useRef(null);

  useEffect(() => {
    setMounted(true);
    const t = setTimeout(() => {
      if (lineRef.current) lineRef.current.style.strokeDashoffset = '0';
    }, 350);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <main style={{ background: NEU.bg }}>

        {/* ══════════ HERO ═════════════════════════════════ */}
        <section style={{
          minHeight: '60vh',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '120px 24px 80px',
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

          <div style={{ textAlign: 'center', maxWidth: 720, position: 'relative', zIndex: 1 }}>
            {/* Status chip */}
            <div className="status-chip" style={{ display: 'inline-flex', marginBottom: 32 }}>
              <span style={{ position: 'relative', display: 'flex', width: 8, height: 8 }}>
                <span className="ping-dot" style={{
                  position: 'absolute', inset: 0, borderRadius: '50%',
                  background: NEU.orange, opacity: 0.55,
                }} />
                <span style={{
                  position: 'relative', width: 8, height: 8,
                  borderRadius: '50%', background: NEU.orange, display: 'block',
                }} />
              </span>
              <span className="label-caps" style={{ color: NEU.orange, fontSize: 10 }}>
                6 Sectors · 1 Platform · 0 Camera Replacements
              </span>
            </div>

            {/* H1 */}
            <h1 style={{
              fontSize: 'clamp(36px, 5.5vw, 62px)',
              fontWeight: 800, color: NEU.charcoal,
              letterSpacing: '-0.022em', lineHeight: 1.06,
              margin: '0 0 18px 0',
            }}>
              Every Industry Has<br />A Surveillance Problem.{' '}
              <span style={{ color: NEU.orange, position: 'relative', whiteSpace: 'nowrap' }}>
                We Built the Fix.
                <svg viewBox="0 0 300 10"
                  style={{ position: 'absolute', bottom: -3, left: 0, width: '100%' }}
                  fill="none">
                  <path
                    ref={lineRef}
                    d="M4 7 Q75 2 150 7 T296 7"
                    stroke={NEU.orange} strokeWidth="2.5" strokeLinecap="round"
                    style={{
                      strokeDasharray: 380,
                      strokeDashoffset: mounted ? 0 : 380,
                      transition: 'stroke-dashoffset 900ms cubic-bezier(0.4,0,0.2,1)',
                      opacity: 0.28,
                    }}
                  />
                </svg>
              </span>
            </h1>

            <p style={{
              fontSize: 17, color: NEU.muted,
              lineHeight: 1.75, maxWidth: 560,
              margin: '24px auto 36px',
            }}>
              OnekBytes installs an AI edge device on your existing CCTV — no new cameras,
              no cloud dependency — and turns passive recording into real-time intelligence.
            </p>

            {/* Sector pills — neumorphic inset */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
              {['Jewellery Retail', 'Education', 'Government', 'Banking & ATMs', 'Public Safety', 'Women Safety'].map((l) => (
                <span key={l} style={{
                  background: NEU.bg,
                  borderRadius: 9999, padding: '6px 16px',
                  fontSize: 10, fontWeight: 700,
                  color: NEU.orange,
                  fontFamily: 'Geist Mono, monospace',
                  letterSpacing: '0.08em', textTransform: 'uppercase',
                  boxShadow: NEU.insetSm,
                }}>{l}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════ CARDS GRID ═══════════════════════════ */}
        <section style={{ padding: '40px 24px 88px', maxWidth: 1280, margin: '0 auto' }}>
          <p className="label-caps" style={{ color: NEU.orange, textAlign: 'center', marginBottom: 10 }}>
            OUR SOLUTIONS
          </p>
          <h2 style={{
            fontSize: 'clamp(20px, 2.5vw, 30px)', fontWeight: 700,
            color: NEU.charcoal, textAlign: 'center', margin: '0 0 8px 0',
          }}>
            Choose your sector — we have built for all of them.
          </h2>
          <p style={{
            fontSize: 14, color: NEU.muted,
            textAlign: 'center', maxWidth: 420,
            margin: '0 auto 52px', lineHeight: 1.7,
          }}>
            Every solution runs on your existing cameras. No replacements, no cloud, no disruption.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
            gap: 32,
          }}>
            {sectors.map((s) => <SectorCard key={s.id} sector={s} />)}
          </div>
        </section>

        {/* ══════════ PLATFORM PILLARS ═════════════════════ */}
        <section style={{ padding: '72px 24px', background: NEU.bgDeep }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <p className="label-caps" style={{ color: NEU.orange, textAlign: 'center', marginBottom: 10 }}>
              EVERY SOLUTION INCLUDES
            </p>
            <h2 style={{
              fontSize: 'clamp(20px, 2.5vw, 30px)', fontWeight: 700,
              color: NEU.charcoal, textAlign: 'center', margin: '0 0 52px 0',
            }}>
              The same powerful foundation across every sector.
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 28 }}>
              {[
                {
                  icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={NEU.orange} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/><path d="M7 10l2 2 4-4"/></svg>,
                  title: 'Works on your existing cameras',
                  body:  'Every solution runs on your current IP or analog CCTV. Zero new camera installation.',
                },
                {
                  icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={NEU.orange} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"/></svg>,
                  title: 'On-premises edge AI',
                  body:  'All processing on our NVIDIA device — locally. No video ever leaves your premises.',
                },
                {
                  icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={NEU.orange} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>,
                  title: 'Web and mobile dashboard',
                  body:  'Real-time alerts and full analytics — accessible on any device, anywhere you are.',
                },
              ].map((col) => (
                <div key={col.title} style={{
                  background: NEU.bg,
                  borderRadius: 20, padding: '30px 26px',
                  boxShadow: NEU.raised,
                  display: 'flex', flexDirection: 'column', gap: 14,
                }}>
                  {/* Icon well — convex */}
                  <div style={{
                    width: 50, height: 50, borderRadius: 14,
                    background: NEU.bg,
                    boxShadow: NEU.raised,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {col.icon}
                  </div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: NEU.charcoal, margin: 0 }}>
                    {col.title}
                  </h3>
                  <p style={{ fontSize: 13, color: NEU.muted, lineHeight: 1.72, margin: 0 }}>
                    {col.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════ CTA ══════════════════════════════════ */}
        <section style={{ padding: '88px 24px', background: NEU.bg }}>
          {/* Outer raised card */}
          <div style={{
            maxWidth: 740, margin: '0 auto',
            background: NEU.bg,
            borderRadius: 32, padding: 'clamp(32px, 5vw, 60px) clamp(20px, 6vw, 48px)',
            textAlign: 'center',
            boxShadow: NEU.raised,
          }}>
            {/* Inner inset label pill */}
            <span style={{
              display: 'inline-block',
              background: NEU.bg, borderRadius: 9999,
              padding: '5px 18px', marginBottom: 20,
              boxShadow: NEU.insetSm,
              fontSize: 10, fontWeight: 800,
              color: NEU.orange,
              fontFamily: 'Geist Mono, monospace',
              letterSpacing: '0.10em', textTransform: 'uppercase',
            }}>
              Don&apos;t see your sector?
            </span>

            <h2 style={{
              fontSize: 'clamp(22px, 3vw, 36px)', fontWeight: 700,
              color: NEU.charcoal, margin: '0 0 14px 0',
            }}>
              If you have cameras,<br />we can make them intelligent.
            </h2>
            <p style={{
              fontSize: 15, color: NEU.muted,
              maxWidth: 440, margin: '0 auto 36px', lineHeight: 1.78,
            }}>
              Our edge AI platform is sector-agnostic. Talk to our team about your environment — no pitch, just a conversation.
            </p>

            {/* CTA button — convex raised */}
            <Link href="/contact" style={{ textDecoration: 'none' }}>
              <span style={{
                display: 'inline-block',
                background: NEU.bg,
                color: NEU.orange,
                fontWeight: 800, fontSize: 13,
                padding: '14px 36px',
                borderRadius: 9999,
                letterSpacing: '0.08em', textTransform: 'uppercase',
                boxShadow: NEU.raised,
                transition: 'box-shadow 220ms ease',
                fontFamily: 'Geist Mono, monospace',
                cursor: 'pointer',
              }}>
                Contact Our Team →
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
        @keyframes neuBlink {
          0%, 100% { opacity: 1;    box-shadow: 0 0 5px currentColor; }
          50%       { opacity: 0.3; box-shadow: 0 0 2px currentColor; }
        }
      `}</style>
    </>
  );
}
