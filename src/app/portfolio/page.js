'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { industries, partners, FILTERS } from './portfolioData';

/* ═══════════════════════════════════════════════════════════
   NEUMORPHIC DESIGN TOKENS
   Identical to /solutions so the portfolio reads as the same
   surface: warm #FAF9F6 canvas, orange accent, soft dual shadow.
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

/* Status badge palette — orange stays the brand accent, the other
   two are desaturated so "live" always reads loudest. */
const STATUS = {
  live:        { label: 'Live',        dot: '#FF6B00', text: '#a04100' },
  development: { label: 'In Development', dot: '#3B82F6', text: '#1d4ed8' },
  prototype:   { label: 'Prototype',   dot: '#8B8681', text: '#5a4136' },
};

const VISIBLE_INDUSTRIES = new Set(['logistics', 'defence']);

/* ═══════════════════════════════════════════════════════════
   STATUS PILL — floats over the card image well
══════════════════════════════════════════════════════════════ */
function StatusPill({ status }) {
  const s = STATUS[status] ?? STATUS.prototype;
  const isLive = status === 'live';

  return (
    <div style={{
      position: 'absolute', top: 10, right: 11,
      display: 'flex', alignItems: 'center', gap: 5,
      background: 'rgba(250,249,246,0.78)',
      backdropFilter: 'blur(6px)',
      WebkitBackdropFilter: 'blur(6px)',
      borderRadius: 9999, padding: '3px 9px',
      boxShadow: [
        '2px 2px 5px rgba(163,177,198,0.28)',
        '-2px -2px 5px rgba(255,255,255,0.90)',
      ].join(', '),
    }}>
      <span style={{
        width: 6, height: 6, borderRadius: '50%',
        background: s.dot,
        boxShadow: `0 0 5px ${s.dot}`,
        animation: isLive ? 'neuBlink 2.2s ease-in-out infinite' : 'none',
        flexShrink: 0,
      }} />
      <span style={{
        fontSize: 8, fontWeight: 800,
        color: s.text,
        fontFamily: NEU.mono,
        letterSpacing: '0.10em',
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
      }}>{s.label}</span>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   NEUMORPHIC IMAGE WELL — the thumbnail is pressed into the card
══════════════════════════════════════════════════════════════ */
function NeuImageWell({ src, alt, status }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div style={{
      borderRadius: 18,
      padding: 10,
      background: NEU.bg,
      boxShadow: NEU.inset,
    }}>
      <div style={{
        borderRadius: 12,
        padding: 4,
        background: NEU.bg,
        boxShadow: [
          '3px 3px 8px rgba(163,177,198,0.28)',
          '-3px -3px 8px rgba(255,255,255,0.85)',
        ].join(', '),
      }}>
        <div style={{
          borderRadius: 9,
          overflow: 'hidden',
          height: 190,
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
            sizes="(max-width: 768px) 100vw, 33vw"
            unoptimized={src.startsWith('http')}
            onLoad={() => setLoaded(true)}
            onError={() => setLoaded(true)}
            style={{
              width: '100%', height: '100%',
              objectFit: 'cover', display: 'block',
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

          {/* Soft vignette for depth */}
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(163,177,198,0.22) 100%)',
          }} />

          <StatusPill status={status} />
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   PROJECT CARD
══════════════════════════════════════════════════════════════ */
function ProjectCard({ project }) {
  const [hov, setHov] = useState(false);

  return (
    <Link href={project.href} style={{ textDecoration: 'none', display: 'block' }}>
      <article
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          background: NEU.bg,
          borderRadius: 24,
          padding: 22,
          height: '100%',
          display: 'flex', flexDirection: 'column',
          cursor: 'pointer',
          transition: 'all 320ms cubic-bezier(0.22, 1, 0.36, 1)',
          boxShadow: hov ? NEU.raisedHov : NEU.raised,
          transform: hov ? 'translateY(-7px)' : 'translateY(0)',
          border: 'none', outline: 'none',
        }}
      >
        <NeuImageWell src={project.image} alt={project.title} status={project.status} />

        <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', flex: 1 }}>

          {/* Category tag + kind chip */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10,
            flexWrap: 'wrap', marginBottom: 12,
          }}>
            <span style={{
              fontSize: 9.5, fontWeight: 800,
              textTransform: 'uppercase', letterSpacing: '0.11em',
              color: NEU.orange, fontFamily: NEU.mono,
            }}>
              {project.tag}
            </span>
            <span style={{
              background: NEU.bg, borderRadius: 9999,
              padding: '3px 10px',
              fontSize: 8.5, fontWeight: 800,
              color: NEU.muted, fontFamily: NEU.mono,
              letterSpacing: '0.09em', textTransform: 'uppercase',
              boxShadow: NEU.insetSm,
            }}>
              {project.kind}
            </span>
          </div>

          {/* Title */}
          <h3 style={{
            fontSize: 17, fontWeight: 800,
            color: NEU.charcoal,
            margin: '0 0 6px 0', lineHeight: 1.25,
          }}>
            {project.title}
          </h3>

          {/* Client */}
          <p style={{
            fontSize: 11, fontWeight: 700,
            color: NEU.muted, fontFamily: NEU.mono,
            letterSpacing: '0.04em',
            margin: '0 0 12px 0',
          }}>
            {project.client}
          </p>

          {/* Description */}
          <p style={{
            fontSize: 13, color: NEU.muted,
            lineHeight: 1.68, margin: '0 0 18px 0', flex: 1,
          }}>
            {project.desc}
          </p>

          {/* Divider groove */}
          <div style={{
            height: 1, marginBottom: 16,
            background: 'linear-gradient(to right, rgba(163,177,198,0.30), rgba(163,177,198,0.10), rgba(163,177,198,0.30))',
            boxShadow: '0 1px 0 rgba(255,255,255,0.90)',
          }} />

          {/* CTA row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{
              fontSize: 10.5, fontWeight: 800,
              color: NEU.orange, fontFamily: NEU.mono,
              letterSpacing: '0.09em', textTransform: 'uppercase',
            }}>
              View Project
            </span>

            <div style={{
              width: 34, height: 34, borderRadius: '50%',
              background: hov ? NEU.orange : NEU.bg,
              transition: 'all 280ms ease',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: hov
                ? `3px 3px 8px rgba(163,177,198,0.38), -3px -3px 8px rgba(255,255,255,0.90), 0 0 0 2px ${NEU.orange}`
                : NEU.raised,
            }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                stroke={hov ? '#fff' : NEU.orange} strokeWidth="2.5"
                strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}

/* ═══════════════════════════════════════════════════════════
   FILTER TABS — sticky Show All / Software / Hardware
══════════════════════════════════════════════════════════════ */
function FilterTabs({ active, setActive, visibleCount }) {
  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 30,
      padding: '16px 24px',
      background: 'rgba(250,249,246,0.82)',
      backdropFilter: 'blur(18px)',
      WebkitBackdropFilter: 'blur(18px)',
      borderBottom: '1px solid rgba(163,177,198,0.20)',
    }}>
      <div style={{
        maxWidth: 1280, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        gap: 16, flexWrap: 'wrap',
      }}>
        {/* Tab group — inset trough holding raised/pressed pills */}
        <div
          role="tablist"
          aria-label="Filter portfolio by project type"
          style={{
            display: 'inline-flex', gap: 6,
            background: NEU.bg, borderRadius: 9999,
            padding: 6, boxShadow: NEU.insetSm,
          }}
        >
          {FILTERS.map((f) => {
            const on = active === f.id;
            return (
              <button
                key={f.id}
                role="tab"
                aria-selected={on}
                onClick={() => setActive(f.id)}
                style={{
                  border: 'none', cursor: 'pointer',
                  borderRadius: 9999,
                  padding: '9px 20px',
                  fontSize: 10.5, fontWeight: 800,
                  fontFamily: NEU.mono,
                  letterSpacing: '0.10em', textTransform: 'uppercase',
                  color: on ? '#fff' : NEU.muted,
                  background: on ? NEU.orange : NEU.bg,
                  boxShadow: on
                    ? 'inset 2px 2px 5px rgba(140,50,0,0.28), inset -2px -2px 5px rgba(255,150,80,0.35)'
                    : '4px 4px 9px rgba(163,177,198,0.34), -4px -4px 9px rgba(255,255,255,0.92)',
                  transition: 'all 260ms cubic-bezier(0.22, 1, 0.36, 1)',
                  WebkitTapHighlightColor: 'transparent',
                }}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Live result counter */}
        <span style={{
          fontSize: 10, fontWeight: 800,
          color: NEU.muted, fontFamily: NEU.mono,
          letterSpacing: '0.10em', textTransform: 'uppercase',
        }}>
          {visibleCount} {visibleCount === 1 ? 'Project' : 'Projects'} Shown
        </span>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   INDUSTRY SECTION HEADER — numbered, like a spec sheet
══════════════════════════════════════════════════════════════ */
function IndustryHeader({ number, name, blurb, count }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'flex-start', gap: 20,
      marginBottom: 34, flexWrap: 'wrap',
    }}>
      {/* Number well — pressed into the canvas */}
      <div style={{
        width: 62, height: 62, borderRadius: 18,
        background: NEU.bg, boxShadow: NEU.inset,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <span style={{
          fontSize: 20, fontWeight: 800,
          color: NEU.orange, fontFamily: NEU.mono,
          letterSpacing: '-0.02em',
        }}>{number}</span>
      </div>

      <div style={{ flex: 1, minWidth: 240 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <h2 style={{
            fontSize: 'clamp(21px, 3vw, 30px)', fontWeight: 800,
            color: NEU.charcoal, margin: 0, letterSpacing: '-0.015em',
          }}>
            {name}
          </h2>
          <span style={{
            background: NEU.bg, borderRadius: 9999,
            padding: '4px 12px',
            fontSize: 9.5, fontWeight: 800,
            color: NEU.orange, fontFamily: NEU.mono,
            letterSpacing: '0.09em', textTransform: 'uppercase',
            boxShadow: NEU.insetSm,
          }}>
            {count} {count === 1 ? 'Project' : 'Projects'}
          </span>
        </div>
        <p style={{
          fontSize: 13.5, color: NEU.muted,
          lineHeight: 1.72, margin: '8px 0 0 0', maxWidth: 620,
        }}>
          {blurb}
        </p>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   PAGE
══════════════════════════════════════════════════════════════ */
export default function PortfolioPage() {
  const [active, setActive] = useState('all');

  /* Filter once, then drop any industry left with zero cards. */
  const visibleIndustries = useMemo(() => {
    const retainedIndustries = industries.filter((industry) => VISIBLE_INDUSTRIES.has(industry.id));
    if (active === 'all') return retainedIndustries;
    return retainedIndustries
      .map((ind) => ({ ...ind, projects: ind.projects.filter((p) => p.kind === active) }))
      .filter((ind) => ind.projects.length > 0);
  }, [active]);

  const visibleCount = useMemo(
    () => visibleIndustries.reduce((n, ind) => n + ind.projects.length, 0),
    [visibleIndustries],
  );

  return (
    <>
      <main style={{ background: NEU.bg }}>

        {/* ══════════ HERO ═════════════════════════════════ */}
        <section style={{
          minHeight: '62vh',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '140px 24px 72px',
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

          <div style={{ textAlign: 'center', maxWidth: 760, position: 'relative', zIndex: 1 }}>
            {/* H1 */}
            <h1 style={{
              fontSize: 'clamp(34px, 5.5vw, 62px)',
              fontWeight: 800, color: NEU.charcoal,
              letterSpacing: '-0.022em', lineHeight: 1.06,
              margin: '0 0 18px 0',
            }}>
              Everything We Have Built,{' '}
              <span style={{ color: NEU.orange, position: 'relative', whiteSpace: 'nowrap' }}>
                In One Place.
                <svg viewBox="0 0 300 10"
                  style={{ position: 'absolute', bottom: -3, left: 0, width: '100%' }}
                  fill="none">
                  <path
                    d="M4 7 Q75 2 150 7 T296 7"
                    stroke={NEU.orange} strokeWidth="2.5" strokeLinecap="round"
                    style={{
                      strokeDasharray: 380,
                      opacity: 0.28,
                      animation: 'neuUnderline 900ms cubic-bezier(0.4,0,0.2,1) 350ms both',
                    }}
                  />
                </svg>
              </span>
            </h1>

            {/* Scroll cue */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 9,
              background: NEU.bg, borderRadius: 9999,
              padding: '8px 18px', boxShadow: NEU.insetSm,
            }}>
              <span style={{
                fontSize: 9.5, fontWeight: 800,
                color: NEU.muted, fontFamily: NEU.mono,
                letterSpacing: '0.12em', textTransform: 'uppercase',
              }}>
                Scroll to explore
              </span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                stroke={NEU.orange} strokeWidth="2.5"
                strokeLinecap="round" strokeLinejoin="round"
                style={{ animation: 'neuNudge 1.8s ease-in-out infinite' }}>
                <path d="M12 5v14M19 12l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </section>

        {/* ══════════ FILTER BAR ═══════════════════════════ */}
        <FilterTabs active={active} setActive={setActive} visibleCount={visibleCount} />

        {/* ══════════ INDUSTRY SECTIONS ════════════════════ */}
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '56px 24px 24px' }}>
          {visibleIndustries.map((ind) => (
            <section key={ind.id} id={ind.id} style={{ marginBottom: 76, scrollMarginTop: 90 }}>
              <IndustryHeader
                number={ind.number}
                name={ind.name}
                blurb={ind.blurb}
                count={ind.projects.length}
              />

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
                gap: 32,
                alignItems: 'stretch',
              }}>
                {ind.projects.map((p) => <ProjectCard key={p.id} project={p} />)}
              </div>
            </section>
          ))}

          {visibleIndustries.length === 0 && (
            <p style={{
              textAlign: 'center', color: NEU.muted,
              fontSize: 14, padding: '60px 0 90px',
            }}>
              No projects match this filter yet.
            </p>
          )}
        </div>

        {/* ══════════ PARTNER STRIP ════════════════════════ */}
        <section style={{ padding: '72px 24px', background: NEU.bg }}>
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            <p className="label-caps" style={{ color: NEU.orange, textAlign: 'center', marginBottom: 34 }}>
              BACKED BY & BUILT WITH
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
              gap: 20,
            }}>
              {partners.map((p) => (
                <div key={p.alt} style={{
                  background: NEU.bg, borderRadius: 18,
                  padding: '20px 16px', height: 92,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: NEU.insetSm,
                }}>
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={200}
                    height={60}
                    style={{
                      maxWidth: '100%', maxHeight: 46,
                      objectFit: 'contain',
                      filter: 'grayscale(100%)',
                      opacity: 0.62,
                      transition: 'filter 260ms ease, opacity 260ms ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.filter = 'grayscale(0%)';
                      e.currentTarget.style.opacity = '1';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.filter = 'grayscale(100%)';
                      e.currentTarget.style.opacity = '0.62';
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      <style>{`
        @keyframes neuShimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        @keyframes neuBlink {
          0%, 100% { opacity: 1;   }
          50%      { opacity: 0.3; }
        }
        @keyframes neuNudge {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(3px); }
        }
        @keyframes neuUnderline {
          from { stroke-dashoffset: 380; }
          to   { stroke-dashoffset: 0; }
        }
      `}</style>
    </>
  );
}
