'use client';

import { useState, useRef, useEffect } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

/* ─── Home-page theme tokens ─────────────────────────────── */
const T = {
  canvas:    '#FAF9F6',
  orange:    '#FF6B00',
  orangeDim: 'rgba(255,107,0,0.07)',
  orangeBdr: 'rgba(255,107,0,0.18)',
  charcoal:  '#1A1A1A',
  muted:     '#5a4136',
  mutedMid:  'rgba(90,65,54,0.70)',
  border:    'rgba(163,177,198,0.30)',
  shadow:    '9px 9px 16px rgba(163,177,198,0.35), -9px -9px 16px rgba(255,255,255,0.80)',
  shadowHov: '12px 12px 24px rgba(163,177,198,0.40), -12px -12px 24px rgba(255,255,255,0.90)',
};

/* ─── Inline SVG icon library ────────────────────────────── */
const ICONS = {
  'shield-alert':    (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
  'users':           (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  'scan-eye':        (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="1"/><path d="M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"/></svg>,
  'moon':            (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>,
  'camera':          (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>,
  'bar-chart-2':     (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  'clipboard-list':  (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/></svg>,
  'shield':          (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  'user-x':          (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="18" y1="8" x2="23" y2="13"/><line x1="23" y1="8" x2="18" y2="13"/></svg>,
  'alert-triangle':  (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  'layout-dashboard':(c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/></svg>,
  'clipboard-check': (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><polyline points="9 11 12 14 16 10"/></svg>,
  'activity':        (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  'user-check':      (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/></svg>,
  'file-bar-chart':  (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>,
  'credit-card':     (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>,
  'file-text':       (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>,
  'car':             (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v9a2 2 0 0 1-2 2h-3"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>,
  'search':          (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  'git-branch':      (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>,
  'lock':            (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
  'clock':           (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  'bell':            (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
  'network':         (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg>,
  'user-plus':       (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>,
  'plug':            (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8H6a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2Z"/></svg>,
  'map':             (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>,
  'eye':             (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  'settings':        (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
};

function Icon({ name, color = T.orange }) {
  const fn = ICONS[name];
  return fn ? <span style={{ display: 'inline-flex', color }}>{fn(color)}</span> : null;
}

/* ═══════════════ DETAIL PAGE TEMPLATE ═══════════════════════ */
export default function DetailTemplate({ sector }) {
  return (
      <main style={{ background: T.canvas }}>

        {/* Breadcrumb + Back */}
        <div style={{ paddingTop: 80, paddingBottom: 0, paddingLeft: 16, paddingRight: 16, maxWidth: 1248, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <Link href="/solutions" style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              fontSize: 13, fontWeight: 700, color: T.orange, textDecoration: 'none',
              fontFamily: 'Geist, monospace', letterSpacing: '0.04em',
            }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 5l-7 7 7 7" />
              </svg>
              Back to Solutions
            </Link>
            <nav style={{ fontSize: 12, color: T.muted, opacity: 0.6, fontFamily: 'Geist, monospace' }}>
              <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
              {' / '}
              <Link href="/solutions" style={{ color: 'inherit', textDecoration: 'none' }}>Solutions</Link>
              {' / '}
              <span style={{ color: T.muted }}>{sector.name}</span>
            </nav>
          </div>
        </div>

        {/* ════════════════ HERO ══════════════════════════════ */}
        <section style={{
          minHeight: '75vh',
          display: 'flex', alignItems: 'center',
          padding: '60px 24px 80px',
          position: 'relative', overflow: 'hidden',
        }}>
          {/* Blueprint grid */}
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            backgroundImage: `
              linear-gradient(to right,  rgba(0,0,0,0.055) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(0,0,0,0.055) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }} />
          {/* Orange ambient glow */}
          <div style={{
            position: 'absolute', top: '-10%', left: '50%', transform: 'translateX(-50%)',
            width: '70vw', height: '50vw', pointerEvents: 'none',
            background: 'radial-gradient(circle, rgba(255,107,0,0.06) 0%, transparent 65%)',
            filter: 'blur(80px)',
          }} />

          <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))', gap: 40, alignItems: 'center', position: 'relative', zIndex: 1 }}>

            {/* LEFT */}
            <div>
              {/* Status chip */}
              <div className="status-chip" style={{ display: 'inline-flex', marginBottom: 28 }}>
                <span className="relative flex" style={{ width: 8, height: 8 }}>
                  <span className="ping-dot" style={{ position: 'absolute', display: 'inline-flex', width: '100%', height: '100%', borderRadius: '50%', background: T.orange, opacity: 0.60 }} />
                  <span style={{ position: 'relative', display: 'inline-flex', width: 8, height: 8, borderRadius: '50%', background: T.orange }} />
                </span>
                <span className="label-caps" style={{ color: T.orange, fontSize: 10 }}>
                  OnekBytes for {sector.name}
                </span>
              </div>

              {/* H1 */}
              <h1 style={{
                fontSize: 'clamp(30px, 4vw, 52px)',
                fontWeight: 800, color: T.charcoal,
                letterSpacing: '-0.02em', lineHeight: 1.12, margin: '0 0 22px 0',
              }}>
                {sector.heroH1.map((line, i) => (
                  <span key={i}>{line}{i < sector.heroH1.length - 1 && <br />}</span>
                ))}
              </h1>

              {/* Problem */}
              <p style={{ fontSize: 17, color: T.mutedMid, lineHeight: 1.75, margin: '0 0 16px 0' }}>
                {sector.heroProblem}
              </p>
              {/* Solution */}
              <p style={{ fontSize: 15, color: T.mutedMid, lineHeight: 1.75, margin: '0 0 32px 0' }}>
                {sector.heroSolution}
              </p>

              {/* CTAs — matches home page button style */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
                <Link href={`/contact?sector=${sector.id}`} style={{
                  display: 'inline-block', padding: '13px 28px',
                  background: T.charcoal, color: '#fff',
                  borderRadius: 9999, fontWeight: 700, fontSize: 14, textDecoration: 'none',
                  letterSpacing: '0.02em', transition: 'all 300ms ease',
                }}>
                  Get This Solution
                </Link>
                <a href="#how-it-works" style={{
                  display: 'inline-block', padding: '12px 28px',
                  border: `1px solid ${T.orange}`, color: T.orange,
                  borderRadius: 9999, fontWeight: 600, fontSize: 14, textDecoration: 'none',
                  background: 'transparent', transition: 'all 300ms ease',
                }}>
                  How It Works
                </a>
              </div>

              {/* Trust row */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                {['No new cameras required', 'Same-day deployment', 'On-premises processing'].map((t) => (
                  <span key={t} style={{ fontSize: 12, fontWeight: 600, color: T.mutedMid, display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'Geist, monospace', letterSpacing: '0.03em' }}>
                    <span style={{ color: T.orange, fontWeight: 800 }}>✓</span> {t}
                  </span>
                ))}
              </div>
            </div>

            {/* RIGHT — hero image or video in neumorphic frame */}
            <div>
              {sector.heroVideo ? (
                <div style={{ position: 'relative' }}>
                  <ScrollVideoCard src={sector.heroVideo} />
                </div>
              ) : (
                <div style={{
                  borderRadius: 24, overflow: 'hidden',
                  boxShadow: '18px 18px 36px rgba(163,177,198,0.40), -18px -18px 36px rgba(255,255,255,0.90), 0 0 0 1px rgba(255,255,255,0.50)',
                  position: 'relative',
                }}>
                  <img
                    src={sector.heroImage}
                    alt={`${sector.name} — OnekBytes solution`}
                    style={{ width: '100%', height: 'auto', minHeight: 240, maxHeight: 420, objectFit: 'cover', display: 'block' }}
                  />
                  {/* Glass overlay panel — dark, same as before */}
                  <div style={{
                    position: 'absolute', bottom: 20, left: 20,
                    background: 'rgba(18,8,46,0.72)', backdropFilter: 'blur(16px)',
                    borderRadius: 14, padding: '13px 17px',
                    border: '1px solid rgba(255,255,255,0.10)',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 7 }}>
                      <span style={{ display: 'inline-block', width: 7, height: 7, borderRadius: '50%', background: '#FF6B00', boxShadow: '0 0 0 3px rgba(255,107,0,0.25)' }} />
                      <span className="label-caps" style={{ color: '#fff', fontSize: 10 }}>AI Active</span>
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.88)', fontSize: 13, fontWeight: 500 }}>{sector.heroStat}</div>
                    <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: 12, marginTop: 2 }}>{sector.heroStatCameras}</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <section style={{ background: '#F5F5F0', padding: '80px 24px' }}>
          <div style={{ maxWidth: 720, margin: '0 auto' }}>
            <p className="label-caps" style={{ color: T.orange, marginBottom: 12, textAlign: 'center' }}>THE CHALLENGE</p>
            <h2 style={{ fontSize: 'clamp(22px, 2.8vw, 34px)', fontWeight: 700, color: T.charcoal, margin: '0 0 28px 0', lineHeight: 1.3, textAlign: 'center' }}>
              {sector.challengeHeading}
            </h2>
            {[sector.challengeP1, sector.challengeP2, sector.challengeP3].map((p, i) => (
              <p key={i} style={{ fontSize: 15, color: T.mutedMid, lineHeight: 1.8, margin: '0 0 18px 0' }}>{p}</p>
            ))}
          </div>

          {sector.challengeVideo && (
            <div style={{ maxWidth: 900, margin: '40px auto 0', padding: '0 24px' }}>
              <div style={{
                width: '100%',
                aspectRatio: '16/9',
                borderRadius: 20,
                overflow: 'hidden',
                boxShadow: T.shadow,
                border: '1px solid rgba(255,255,255,0.50)',
                background: '#000'
              }}>
                <CustomVideoPlayer 
                  src={sector.challengeVideo}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
            </div>
          )}
        </section>

        {/* ════════════════ HOW IT WORKS ════════════════════════ */}
        <section id="how-it-works" style={{ background: T.canvas, padding: '80px 24px' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <p className="label-caps" style={{ color: T.orange, textAlign: 'center', marginBottom: 12 }}>HOW IT WORKS</p>
            <h2 style={{ fontSize: 'clamp(22px, 2.8vw, 34px)', fontWeight: 700, color: T.charcoal, textAlign: 'center', margin: '0 0 52px 0' }}>
              From your camera to real-time intelligence in four steps.
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 20, marginBottom: 36 }}>
              {sector.steps.map((step) => (
                <div key={step.num} style={{
                  background: '#FAF9F6',
                  boxShadow: T.shadow,
                  border: '1px solid rgba(255,255,255,0.50)',
                  borderRadius: 18, padding: 24,
                  position: 'relative', overflow: 'hidden',
                }}>
                  {/* Faded number */}
                  <span style={{
                    position: 'absolute', top: 10, right: 14,
                    fontSize: 44, fontWeight: 900, color: T.orange, opacity: 0.07,
                    lineHeight: 1, pointerEvents: 'none', userSelect: 'none',
                  }}>{step.num}</span>
                  {/* Icon */}
                  <div style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: T.orangeDim,
                    border: `1px solid ${T.orangeBdr}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: 16,
                    boxShadow: 'inset 2px 2px 4px rgba(163,177,198,0.18), inset -2px -2px 4px rgba(255,255,255,0.70)',
                  }}>
                    <Icon name={step.icon} />
                  </div>
                  <p className="label-caps" style={{ color: T.orange, marginBottom: 8 }}>Step {step.num}</p>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: T.charcoal, margin: '0 0 10px 0' }}>{step.title}</h3>
                  <p style={{ fontSize: 13, color: T.mutedMid, lineHeight: 1.65, margin: 0 }}>{step.desc}</p>
                </div>
              ))}
            </div>

            {/* Full-width note — matches orange data line style */}
            <div style={{
              background: '#FAF9F6',
              borderLeft: `4px solid ${T.orange}`,
              borderRadius: '0 12px 12px 0',
              padding: '18px 26px',
              boxShadow: '4px 4px 12px rgba(163,177,198,0.20), -4px -4px 12px rgba(255,255,255,0.70)',
            }}>
              <p className="label-caps" style={{ color: T.orange, margin: 0 }}>
                OnekBytes processes every frame locally in under 50ms — your footage never leaves your premises. No cloud, no subscription.
              </p>
            </div>
          </div>
        </section>

        {/* ════════════════ FEATURES ════════════════════════════ */}
        <section style={{ background: '#F5F5F0', padding: '80px 24px' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <p className="label-caps" style={{ color: T.orange, textAlign: 'center', marginBottom: 12 }}>WHAT YOU GET</p>
            <h2 style={{ fontSize: 'clamp(22px, 2.8vw, 34px)', fontWeight: 700, color: T.charcoal, textAlign: 'center', margin: '0 0 52px 0' }}>
              Every capability OnekBytes delivers for {sector.name}.
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 22 }}>
              {sector.features.map((feat) => <FeatureCard key={feat.title} feat={feat} />)}
            </div>
          </div>
        </section>



      </main>
  );
}

/* ─── Feature Card — neumorphic ─────────────────────────── */
function FeatureCard({ feat }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: '#FAF9F6',
        borderRadius: 16, padding: 26,
        boxShadow: hov ? T.shadowHov : T.shadow,
        border: `1px solid ${hov ? 'rgba(255,107,0,0.22)' : 'rgba(255,255,255,0.50)'}`,
        transition: 'all 300ms cubic-bezier(0.2, 0.8, 0.2, 1)',
        transform: hov ? 'translateY(-4px)' : 'translateY(0)',
      }}
    >
      <div style={{
        width: 40, height: 40, borderRadius: 11,
        background: T.orangeDim, border: `1px solid ${T.orangeBdr}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14,
        boxShadow: 'inset 2px 2px 4px rgba(163,177,198,0.16), inset -2px -2px 4px rgba(255,255,255,0.65)',
      }}>
        <Icon name={feat.icon} />
      </div>
      <h3 style={{ fontSize: 16, fontWeight: 700, color: T.charcoal, margin: '0 0 9px 0' }}>{feat.title}</h3>
      <p style={{ fontSize: 13, color: T.mutedMid, lineHeight: 1.65, margin: 0 }}>{feat.desc}</p>
    </div>
  );
}


/* ─── Custom Video Player with Play Button ──────────────── */
function CustomVideoPlayer({ src, style }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleFullScreen = (e) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    } else if (videoRef.current.webkitRequestFullscreen) {
      videoRef.current.webkitRequestFullscreen();
    } else if (videoRef.current.msRequestFullscreen) {
      videoRef.current.msRequestFullscreen();
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <video
        ref={videoRef}
        src={src}
        loop
        playsInline
        style={{ ...style, cursor: 'pointer' }}
        onClick={togglePlay}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      {!isPlaying && (
        <button
          onClick={togglePlay}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 72,
            height: 72,
            borderRadius: '50%',
            background: 'rgba(0, 0, 0, 0.4)',
            backdropFilter: 'blur(8px)',
            border: '2px solid rgba(255, 255, 255, 0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            zIndex: 10,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(0, 0, 0, 0.6)';
            e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1.05)';
            e.currentTarget.style.border = '2px solid rgba(255, 255, 255, 0.9)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(0, 0, 0, 0.4)';
            e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1)';
            e.currentTarget.style.border = '2px solid rgba(255, 255, 255, 0.6)';
          }}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="white" style={{ marginLeft: 4 }}>
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
        </button>
      )}

      {/* Fullscreen Button */}
      <button
        onClick={toggleFullScreen}
        style={{
          position: 'absolute',
          bottom: 16,
          right: 16,
          width: 40,
          height: 40,
          borderRadius: 8,
          background: 'rgba(0, 0, 0, 0.3)',
          backdropFilter: 'blur(4px)',
          border: '1px solid rgba(255, 255, 255, 0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          zIndex: 10,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'rgba(0, 0, 0, 0.6)';
          e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.7)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'rgba(0, 0, 0, 0.3)';
          e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.4)';
        }}
        title="Full Screen"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
        </svg>
      </button>
    </div>
  );
}

/* ─── Scroll Video Card for Hero ────────────────────────── */
function ScrollVideoCard({ src }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"]
  });
  const rotateX = useTransform(scrollYProgress, [0, 1], [15, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);

  return (
    <div ref={containerRef} style={{ perspective: '1000px', width: '100%' }}>
      <motion.div
        style={{
          rotateX,
          scale,
          boxShadow:
            "0 45px 85px rgba(15, 23, 42, 0.08), " +  
            "0 15px 35px rgba(148, 163, 184, 0.06), " +
            "inset 0 2.5px 3px rgba(255, 255, 255, 0.95), " + 
            "inset 0 -2.5px 3px rgba(100, 116, 139, 0.15), " + 
            "inset 2px 0 0 rgba(255, 255, 255, 0.70), " +
            "inset -2px 0 0 rgba(100, 116, 139, 0.08)",
          background: "linear-gradient(145deg, #ffffff 0%, #e2e4e7 40%, #c8cbd0 80%, #f4f5f7 100%)",
        }}
        className="w-full rounded-[24px] p-[6px]"
      >
        <div
          className="w-full rounded-[20px] p-2 md:p-3 relative"
          style={{
            background: "linear-gradient(135deg, #ffffff 0%, #f1f3f5 35%, #dbe0e5 65%, #fdfdfe 100%)",
            boxShadow:
              "inset 0 4px 10px rgba(255, 255, 255, 0.90), " +
              "inset 0 -6px 14px rgba(100, 116, 139, 0.10), " +
              "inset 4px 0 10px rgba(255, 255, 255, 0.70), " +
              "inset -4px 0 10px rgba(100, 116, 139, 0.05)",
          }}
        >
          <div
            className="w-full rounded-[16px] overflow-hidden"
            style={{
              boxShadow:
                "inset 0 4px 10px rgba(0, 0, 0, 0.85), " +
                "inset 0 -2px 6px rgba(255, 255, 255, 0.15), " +
                "0 1px 1px rgba(255, 255, 255, 0.80)",
              background: "#1a1a1a",
              aspectRatio: '16/9'
            }}
          >
            <CustomVideoPlayer 
              src={src}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
