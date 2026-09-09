'use client';

import { useState } from 'react';
import Link from 'next/link';
import { allProjects } from '../portfolioData';

/* ═══════════════════════════════════════════════════════════
   NEUMORPHIC DESIGN TOKENS
   Identical to /portfolio so this case study reads as the same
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

/* Case-study content — mirrors the reference product page's structure,
   rewritten around OneKByte's own build for the same class of client. */
const SPECS = [
  { label: 'Field Layer', value: 'Drones and ground robots fitted with thermal, RGB and zoom sensors' },
  { label: 'AI Layer', value: 'YOLOv8 defect detection with human-in-the-loop analyst review' },
  { label: 'Delivery', value: 'GPS-mapped inspection report in under 2 hours' },
  { label: 'Infrastructure', value: '12-service stack running on AWS ECS Fargate' },
];

const FEATURES = [
  {
    n: '01',
    title: 'Drone & Ground-Robot Data Collection',
    desc: 'Multi-sensor drones and ground robots sweep every asset in a single pass, capturing thermal, RGB and zoom imagery without shutting down operations.',
  },
  {
    n: '02',
    title: 'YOLOv8 Defect Detection',
    desc: 'Every frame runs through a YOLOv8 model trained to catch structural defects, corrosion and thermal anomalies at inspection speed.',
  },
  {
    n: '03',
    title: 'Severity Classification (P1–P4)',
    desc: 'Detected issues are graded into priority tiers, so the client’s team sees what needs attention first instead of scanning a flat list.',
  },
  {
    n: '04',
    title: 'Human-in-the-Loop Validation',
    desc: 'A trained analyst reviews every flagged finding before it reaches the portal, keeping false positives out of the final report.',
  },
  {
    n: '05',
    title: 'GPS Asset Health Map',
    desc: 'Findings surface directly on a georeferenced map of the site, so location context reaches the client without cross-referencing spreadsheets.',
  },
  {
    n: '06',
    title: 'Historical Comparison & Maintenance Tracking',
    desc: 'Every inspection cycle is stored, letting the portal surface degradation trends and maintenance history side by side.',
  },
  {
    n: '07',
    title: 'Two-Hour Turnaround',
    desc: 'Reports reach the client’s portal in under two hours, against the five to ten business days typical of a manual inspection cycle.',
  },
];

const FLOW_STEPS = [
  { title: 'Field Collection', sub: 'Drone + ground-robot sweep · thermal / RGB / zoom' },
  { title: 'AI Detection Layer', sub: 'YOLOv8 defect detection' },
  { title: 'Analyst Review', sub: 'Human-in-the-loop validation · severity grading P1–P4' },
  { title: 'Client Portal', sub: 'GPS asset health map · historical comparison' },
];

/* Related logistics projects, pulled from the shared portfolio dataset
   so this page never drifts out of sync with /portfolio. */
const MORE_FROM_LOGISTICS = allProjects.filter(
  (p) => p.tag.includes('Logistics') || p.tag.includes('Transport') || p.tag.includes('EV')
).filter((p) => p.id !== 'log-location-intelligence').slice(0, 3);

/* ═══════════════════════════════════════════════════════════
   NUMBER WELL — small pressed square used for step/feature indices
══════════════════════════════════════════════════════════════ */
function NumberWell({ children, size = 46 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: 14,
      background: NEU.bg, boxShadow: NEU.inset,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0,
    }}>
      <span style={{
        fontSize: size > 40 ? 15 : 12, fontWeight: 800,
        color: NEU.orange, fontFamily: NEU.mono, letterSpacing: '-0.02em',
      }}>{children}</span>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   SECTION EYEBROW — "// overview" style label used throughout
══════════════════════════════════════════════════════════════ */
function Eyebrow({ children }) {
  return (
    <p className="label-caps" style={{ color: NEU.orange, marginBottom: 10 }}>
      {children}
    </p>
  );
}

/* ═══════════════════════════════════════════════════════════
   RELATED PROJECT CARD — compact version of the portfolio card
══════════════════════════════════════════════════════════════ */
function RelatedCard({ project }) {
  const [hov, setHov] = useState(false);
  return (
    <Link href={project.href} style={{ textDecoration: 'none', display: 'block' }}>
      <article
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          background: NEU.bg, borderRadius: 20, padding: 16,
          transition: 'all 300ms cubic-bezier(0.22,1,0.36,1)',
          boxShadow: hov ? NEU.raisedHov : NEU.raised,
          transform: hov ? 'translateY(-5px)' : 'translateY(0)',
        }}
      >
        <div style={{
          borderRadius: 12, overflow: 'hidden', height: 130,
          background: NEU.bgDeep, boxShadow: NEU.insetSm, marginBottom: 14,
        }}>
          <img src={project.image} alt={project.title} loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        </div>
        <span className="label-caps" style={{ color: NEU.orange, fontSize: 9 }}>{project.tag}</span>
        <h3 style={{ fontSize: 14.5, fontWeight: 800, color: NEU.charcoal, margin: '6px 0 0' }}>
          {project.title}
        </h3>
      </article>
    </Link>
  );
}

/* ═══════════════════════════════════════════════════════════
   PAGE
══════════════════════════════════════════════════════════════ */
export default function LocationIntelligenceCaseStudy() {
  return (
    <>
      <main style={{ background: NEU.bg }}>

        {/* ══════════ BREADCRUMB BAR ═══════════════════════ */}
        <div style={{ padding: '128px 24px 0' }}>
          <div style={{
            maxWidth: 1100, margin: '0 auto',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            flexWrap: 'wrap', gap: 14,
          }}>
            <Link href="/portfolio" style={{ textDecoration: 'none' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: NEU.bg, borderRadius: 9999,
                padding: '9px 18px', boxShadow: NEU.insetSm,
                fontSize: 10.5, fontWeight: 800, color: NEU.muted,
                fontFamily: NEU.mono, letterSpacing: '0.08em', textTransform: 'uppercase',
                cursor: 'pointer',
              }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={NEU.orange}
                  strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
                Back to Portfolio
              </span>
            </Link>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <span className="status-chip">
                <span style={{ position: 'relative', display: 'flex', width: 7, height: 7 }}>
                  <span className="ping-dot" style={{
                    position: 'absolute', inset: 0, borderRadius: '50%',
                    background: NEU.orange, opacity: 0.55,
                  }} />
                  <span style={{
                    position: 'relative', width: 7, height: 7,
                    borderRadius: '50%', background: NEU.orange, display: 'block',
                  }} />
                </span>
                <span className="label-caps" style={{ color: NEU.orange, fontSize: 9.5 }}>
                  Our Products · Live
                </span>
              </span>
              <span style={{
                background: NEU.bg, borderRadius: 9999, padding: '5px 16px',
                boxShadow: NEU.insetSm, fontSize: 9.5, fontWeight: 800,
                color: NEU.muted, fontFamily: NEU.mono,
                letterSpacing: '0.10em', textTransform: 'uppercase',
              }}>
                Case Study
              </span>
            </div>
          </div>
        </div>

        {/* ══════════ HERO ═════════════════════════════════ */}
        <section style={{ padding: '40px 24px 0', position: 'relative', overflow: 'hidden' }}>
          <div style={{
            position: 'absolute', top: '-15%', left: '50%', transform: 'translateX(-50%)',
            width: '55vw', height: '55vw', pointerEvents: 'none',
            background: 'radial-gradient(circle, rgba(255,107,0,0.06) 0%, transparent 65%)',
            filter: 'blur(70px)',
          }} />

          <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
            <p className="label-caps" style={{ color: NEU.muted, marginBottom: 14 }}>
              Logistics · Infrastructure Intelligence
            </p>
            <h1 style={{
              fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800,
              color: NEU.charcoal, letterSpacing: '-0.02em', lineHeight: 1.08,
              margin: '0 0 18px 0', maxWidth: 820,
            }}>
              Location Intelligence Platform
            </h1>
            <p style={{
              fontSize: 16.5, color: NEU.muted, lineHeight: 1.75,
              maxWidth: 640, margin: '0 0 12px 0',
            }}>
              Drone and ground-robot inspection intelligence delivered as GPS-mapped
              reports within two hours.
            </p>
            <p style={{
              fontSize: 12, fontWeight: 700, color: NEU.muted,
              fontFamily: NEU.mono, letterSpacing: '0.03em', margin: '0 0 40px 0',
            }}>
              Client: Connect Aerospace LLP
            </p>

            {/* Hero image well */}
            <div style={{
              borderRadius: 28, padding: 14, background: NEU.bg, boxShadow: NEU.inset,
            }}>
              <div style={{
                borderRadius: 18, overflow: 'hidden', position: 'relative',
                minHeight: 320, background: NEU.bgDeep,
                boxShadow: [
                  'inset 2px 2px 6px rgba(163,177,198,0.35)',
                  'inset -2px -2px 6px rgba(255,255,255,0.70)',
                ].join(', '),
              }}>
                <img
                  src="/DEMO_IMAGES/logistics4.webp"
                  alt="Location Intelligence Platform GPS-mapped inspection portal"
                  style={{ width: '100%', height: '100%', maxHeight: 520, objectFit: 'cover', display: 'block' }}
                />
                <div style={{
                  position: 'absolute', inset: 0, pointerEvents: 'none',
                  background: 'radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(163,177,198,0.18) 100%)',
                }} />
              </div>
            </div>
          </div>
        </section>

        {/* ══════════ OVERVIEW ═════════════════════════════ */}
        <section style={{ padding: '80px 24px 0' }}>
          <div style={{ maxWidth: 780, margin: '0 auto' }}>
            <Eyebrow>// overview</Eyebrow>
            <h2 style={{
              fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 800,
              color: NEU.charcoal, margin: '0 0 20px 0',
            }}>
              Overview
            </h2>
            <p style={{ fontSize: 15, color: NEU.muted, lineHeight: 1.85, margin: 0 }}>
              The platform runs as a three-layer system. A field-collection layer sends
              drones and ground robots — fitted with thermal, RGB and zoom sensors —
              across the site to capture every asset in a single sweep. An AI
              intelligence layer runs YOLOv8 defect detection over the footage, with a
              human analyst validating every flagged finding before it ships. A client
              decision layer then surfaces everything through a live web portal: a
              GPS-mapped asset health view, severity-ranked findings, historical
              comparison across inspection cycles, and maintenance tracking. The result
              is a full inspection report delivered within two hours, against the five
              to ten business days a traditional manual inspection cycle typically takes.
            </p>
          </div>
        </section>

        {/* ══════════ SPECIFICATIONS ═══════════════════════ */}
        <section style={{ padding: '64px 24px 0' }}>
          <div style={{ maxWidth: 780, margin: '0 auto' }}>
            <Eyebrow>// specs</Eyebrow>
            <h2 style={{
              fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 800,
              color: NEU.charcoal, margin: '0 0 24px 0',
            }}>
              Specifications
            </h2>

            <div style={{
              background: NEU.bg, borderRadius: 22, boxShadow: NEU.raised, overflow: 'hidden',
            }}>
              {SPECS.map((s, i) => (
                <div key={s.label} style={{
                  display: 'flex', alignItems: 'baseline', gap: 20,
                  padding: '20px 26px',
                  borderBottom: i < SPECS.length - 1 ? '1px solid rgba(163,177,198,0.22)' : 'none',
                  flexWrap: 'wrap',
                }}>
                  <span style={{
                    fontSize: 10.5, fontWeight: 800, color: NEU.orange,
                    fontFamily: NEU.mono, letterSpacing: '0.10em', textTransform: 'uppercase',
                    width: 140, flexShrink: 0,
                  }}>
                    {s.label}
                  </span>
                  <span style={{ fontSize: 14, color: NEU.charcoal, lineHeight: 1.6, flex: 1, minWidth: 200 }}>
                    {s.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════ FEATURES ═════════════════════════════ */}
        <section style={{ padding: '64px 24px 0' }}>
          <div style={{ maxWidth: 780, margin: '0 auto' }}>
            <Eyebrow>// features</Eyebrow>
            <h2 style={{
              fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 800,
              color: NEU.charcoal, margin: '0 0 28px 0',
            }}>
              Features
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {FEATURES.map((f) => (
                <div key={f.n} style={{
                  display: 'flex', gap: 18, alignItems: 'flex-start',
                  background: NEU.bg, borderRadius: 20, padding: 22,
                  boxShadow: NEU.raised,
                }}>
                  <NumberWell>{f.n}</NumberWell>
                  <div>
                    <h3 style={{ fontSize: 15.5, fontWeight: 800, color: NEU.charcoal, margin: '0 0 6px 0' }}>
                      {f.title}
                    </h3>
                    <p style={{ fontSize: 13.5, color: NEU.muted, lineHeight: 1.7, margin: 0 }}>
                      {f.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════ ARCHITECTURE ═════════════════════════ */}
        <section style={{ padding: '64px 24px 0' }}>
          <div style={{ maxWidth: 780, margin: '0 auto' }}>
            <Eyebrow>// architecture</Eyebrow>
            <h2 style={{
              fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 800,
              color: NEU.charcoal, margin: '0 0 8px 0',
            }}>
              Architecture
            </h2>
            <p className="label-caps" style={{ color: NEU.muted, marginBottom: 28, fontSize: 10 }}>
              Inspection Flow
            </p>

            <div style={{
              background: NEU.bgDeep, borderRadius: 24, padding: 'clamp(24px, 5vw, 40px)',
              boxShadow: NEU.insetSm,
            }}>
              {FLOW_STEPS.map((step, i) => (
                <div key={step.title}>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: 18,
                    background: NEU.bg, borderRadius: 16, padding: '16px 22px',
                    boxShadow: NEU.raised,
                  }}>
                    <NumberWell size={38}>{String(i + 1).padStart(2, '0')}</NumberWell>
                    <div>
                      <div style={{ fontSize: 14.5, fontWeight: 800, color: NEU.charcoal }}>
                        {step.title}
                      </div>
                      <div style={{
                        fontSize: 11.5, color: NEU.muted, fontFamily: NEU.mono, marginTop: 2,
                      }}>
                        {step.sub}
                      </div>
                    </div>
                  </div>

                  {i < FLOW_STEPS.length - 1 && (
                    <div style={{
                      display: 'flex', justifyContent: 'center', padding: '10px 0',
                    }}>
                      <svg width="16" height="24" viewBox="0 0 16 24" fill="none"
                        stroke={NEU.orange} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M8 2v18M8 20l-6-6M8 20l6-6" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════ CTA ══════════════════════════════════ */}
        <section style={{ padding: '80px 24px 96px' }}>
          <div style={{
            maxWidth: 740, margin: '0 auto',
            background: NEU.bg, borderRadius: 32,
            padding: 'clamp(32px, 5vw, 60px) clamp(20px, 6vw, 48px)',
            textAlign: 'center', boxShadow: NEU.raised,
          }}>
            <h2 style={{
              fontSize: 'clamp(22px, 3vw, 34px)', fontWeight: 800,
              color: NEU.charcoal, margin: '0 0 12px 0',
            }}>
              Interested in the Location Intelligence Platform?
            </h2>
            <p style={{
              fontSize: 15, color: NEU.muted, maxWidth: 440,
              margin: '0 auto 32px', lineHeight: 1.78,
            }}>
              Let&apos;s discuss how this can work for you.
            </p>

            <Link href="/contact" style={{ textDecoration: 'none' }}>
              <span style={{
                display: 'inline-block', background: NEU.bg, color: NEU.orange,
                fontWeight: 800, fontSize: 13, padding: '14px 36px', borderRadius: 9999,
                letterSpacing: '0.08em', textTransform: 'uppercase',
                boxShadow: NEU.raised, fontFamily: NEU.mono, cursor: 'pointer',
              }}>
                Get in Touch →
              </span>
            </Link>
          </div>
        </section>

        {/* ══════════ MORE FROM LOGISTICS ══════════════════ */}
        {MORE_FROM_LOGISTICS.length > 0 && (
          <section style={{ padding: '0 24px 96px' }}>
            <div style={{ maxWidth: 1100, margin: '0 auto' }}>
              <p className="label-caps" style={{ color: NEU.orange, marginBottom: 22 }}>
                More From Logistics
              </p>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 240px), 1fr))',
                gap: 22,
              }}>
                {MORE_FROM_LOGISTICS.map((p) => <RelatedCard key={p.id} project={p} />)}
              </div>
            </div>
          </section>
        )}

      </main>
    </>
  );
}
