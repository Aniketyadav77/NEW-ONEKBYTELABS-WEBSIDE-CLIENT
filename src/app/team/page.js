'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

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
   TEAM ROSTER — numbered, in the order the team appears on page
══════════════════════════════════════════════════════════════ */
const TEAM = [
  { number: '01', name: 'Aniket Yadav',      title: 'Co-founder & CEO',                image: '/team/aniket-photo.png' },
  { number: '02', name: 'Aditya Singh',      title: 'Chief Technology Officer',        image: '/team/aditya-photo.png' },
  { number: '03', name: 'Aniket Kag',        title: 'Co-founder & Chief AI Engineer',  image: '/team/kag-image.png' },
  { number: '04', name: 'Sharad Polchkal',   title: 'Founding Engineer',               image: '/team/sharad-image.png' },
  { number: '05', name: 'Aditya Raj Gupta',  title: 'Founding Engineer',               image: '/team/adityaraj-photo.png' },
];

/* ═══════════════════════════════════════════════════════════
   NEUMORPHIC PHOTO WELL — the headshot pressed into the card
══════════════════════════════════════════════════════════════ */
function NeuPhotoWell({ src, alt }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div style={{
      borderRadius: 22,
      padding: 10,
      background: NEU.bg,
      boxShadow: NEU.inset,
    }}>
      <div style={{
        borderRadius: 15,
        padding: 4,
        background: NEU.bg,
        boxShadow: [
          '3px 3px 8px rgba(163,177,198,0.28)',
          '-3px -3px 8px rgba(255,255,255,0.85)',
        ].join(', '),
      }}>
        <div style={{
          borderRadius: 11,
          overflow: 'hidden',
          aspectRatio: '3 / 4',
          position: 'relative',
          background: NEU.bgDeep,
          boxShadow: [
            'inset 2px 2px 6px rgba(163,177,198,0.35)',
            'inset -2px -2px 6px rgba(255,255,255,0.70)',
          ].join(', '),
        }}>
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 768px) 80vw, 340px"
            onLoad={() => setLoaded(true)}
            onError={() => setLoaded(true)}
            style={{
              width: '100%', height: '100%',
              objectFit: 'cover', objectPosition: 'top center', display: 'block',
              opacity: 1,
              transition: 'opacity 500ms ease',
            }}
          />

          {!loaded && (
            <div style={{
              position: 'absolute', inset: 0,
              background: `linear-gradient(90deg, ${NEU.bgDeep} 0%, rgba(255,255,255,0.55) 50%, ${NEU.bgDeep} 100%)`,
              backgroundSize: '300% 100%',
              animation: 'neuShimmer 1.6s ease infinite',
            }} />
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   TEAM MEMBER ROW — alternating photo/text like a dossier list
══════════════════════════════════════════════════════════════ */
function MemberRow({ member, index }) {
  const flip = index % 2 === 1;

  return (
    <div
      className={`fade-up fade-up-d${(index % 5) + 1} grid grid-cols-1 md:grid-cols-[280px_1fr] items-center gap-7 md:gap-12 lg:gap-16`}
      style={{
        padding: 'clamp(36px, 6vw, 56px) 0',
        borderBottom: '1px solid rgba(163,177,198,0.24)',
      }}
    >
      {/* Photo — order flips left/right on desktop, always first on mobile */}
      <div
        className={`w-full max-w-[280px] mx-auto md:mx-0 ${flip ? 'md:order-2 md:justify-self-end' : 'md:justify-self-start'}`}
      >
        <NeuPhotoWell src={member.image} alt={member.name} />
      </div>

      {/* Text block */}
      <div
        className={`flex flex-col items-start text-left ${flip ? 'md:order-1 md:items-end md:text-right' : ''}`}
      >

        <span style={{
          fontSize: 13, fontWeight: 800,
          color: NEU.orange, fontFamily: NEU.mono,
          letterSpacing: '0.14em',
          marginBottom: 14,
        }}>
          {member.number} / TEAM
        </span>

        <h3 style={{
          fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800,
          color: NEU.charcoal, margin: '0 0 10px 0',
          letterSpacing: '-0.02em', lineHeight: 1.1,
        }}>
          {member.name}
        </h3>

        <span style={{
          display: 'inline-block',
          background: NEU.bg, borderRadius: 9999,
          padding: '6px 16px',
          fontSize: 11, fontWeight: 800,
          color: NEU.muted, fontFamily: NEU.mono,
          letterSpacing: '0.08em', textTransform: 'uppercase',
          boxShadow: NEU.insetSm,
        }}>
          {member.title}
        </span>
      </div>
    </div>
  );
}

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
              fontWeight: 800, color: NEU.charcoal,
              letterSpacing: '-0.022em', lineHeight: 1.08,
              margin: '0 0 18px 0',
            }}>
              The People Building{' '}
              <span style={{ color: NEU.orange }}>OneKByte Labs.</span>
            </h1>

            <p style={{
              fontSize: 17, color: NEU.muted,
              lineHeight: 1.75, maxWidth: 560,
              margin: '24px auto 0',
            }}>
              A small, technical team of engineers turning existing CCTV cameras
              into real-time AI infrastructure — no cloud dependency required.
            </p>
          </div>
        </section>

        {/* ══════════ GROUP PHOTO ══════════════════════════ */}
        <section className="fade-up fade-up-d1" style={{ padding: '0 24px 88px' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            <div style={{
              borderRadius: 28,
              padding: 12,
              background: NEU.bg,
              boxShadow: NEU.raised,
            }}>
              <div style={{
                borderRadius: 20,
                overflow: 'hidden',
                position: 'relative',
                aspectRatio: '16 / 9',
                background: NEU.bgDeep,
              }}>
                <Image
                  src="/team/the-team-image.jpeg"
                  alt="The OneKByte Labs team"
                  fill
                  sizes="(max-width: 1100px) 100vw, 1100px"
                  style={{ objectFit: 'cover', display: 'block' }}
                  priority
                />
              </div>
            </div>

            <p style={{
              textAlign: 'center', marginTop: 22,
              fontSize: 12.5, fontWeight: 700,
              color: NEU.muted, fontFamily: NEU.mono,
              letterSpacing: '0.05em', lineHeight: 1.7,
              maxWidth: 560, marginLeft: 'auto', marginRight: 'auto',
            }}>
              A technical team of AI engineers and builders, working out of India
              to ship edge AI video analytics for existing camera infrastructure.
            </p>
          </div>
        </section>

        {/* ══════════ TEAM LIST ════════════════════════════ */}
        <section style={{ padding: '0 24px 40px' }}>
          <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <div style={{
              borderTop: '1px solid rgba(163,177,198,0.24)',
            }}>
              {TEAM.map((member, i) => (
                <MemberRow key={member.number} member={member} index={i} />
              ))}
            </div>
          </div>
        </section>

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
