'use client';

import { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const demoImages = [
  '/DEMO_IMAGES/DEMO-IMAGE1.png',
  '/DEMO_IMAGES/DEMO-IMAGE3.png',
  '/DEMO_IMAGES/DEMO-IMAGE4.webp',
  '/DEMO_IMAGES/DEMO-IMAGES5.webp',
];

/*
  Performance globals:
  • lagSmoothing(0) → GSAP never skips frames to "catch up" — keeps animation
    frame-perfect even on heavily loaded devices.
  • normalizeScroll → unified scroll event across trackpad, mouse-wheel and touch,
    eliminating the jitter caused by browser momentum/passive-scroll behaviour.
*/


/* ─── Pipeline Node Data ─────────────────────────────────── */
const pipelineNodes = [
  {
    id: 'MODULE 01',
    title: 'Legacy Cameras / RTSP Input',
    subtitle: 'PHYSICAL CAPTURE LAYER',
    side: 'left',
    image: '/camera-node.png',
    description: 'YOUR EXISTING CCTV CAMERA SETUP',
    specs: [],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 7 16 12 23 17V7z"/>
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
      </svg>
    ),
  },
  {
    id: 'MODULE 02',
    title: '',
    subtitle: '',
    side: 'right',
    image: '/product_image2.png',
    hideHeader: true,
    isNeumorphicTexture: true,
    specs: [],
  },
  {
    id: 'MODULE 03',
    title: 'Secure Gateway Processing',
    subtitle: 'ENCRYPTED ENDPOINT',
    side: 'left',
    isMonitorCard: true,
    specs: [
      { label: 'Encryption',     value: 'AES-256 GCM' },
      { label: 'Auth Type',      value: 'mTLS v1.3' },
      { label: 'Security Level', value: 'Hardened', highlight: true },
    ],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
  },
  {
    id: 'MODULE 04',
    title: 'AI Processing Unit',
    subtitle: 'NVIDIA JETSON — INFERENCE ACCELERATOR',
    side: 'right',
    specs: [
      { label: 'Platform',      value: 'NVIDIA Jetson AGX' },
      { label: 'Model Support', value: 'Transformer / CNN' },
      { label: 'Precision',     value: 'INT8 / FP16' },
      { label: 'Throughput',    value: '1200 FPS', highlight: true },
    ],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2"/>
        <rect x="9" y="9" width="6" height="6"/>
        <path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"/>
      </svg>
    ),
  },
];

/* ─── Build exact pixel-aligned SVG path ─────────────────── */
function buildPath(wrapper) {
  if (!wrapper) return null;
  const cards = Array.from(wrapper.querySelectorAll('[data-pipeline-card-box]'));
  if (cards.length < 4) return null;

  const wr = wrapper.getBoundingClientRect();
  const W  = wr.width;
  const H  = wr.height;
  const cx = W / 2;

  const pts = cards.map((card, i) => {
    const r    = card.getBoundingClientRect();
    const midY = r.top - wr.top + r.height / 2;
    const isLeft = i % 2 === 0;
    const edgeX  = isLeft ? r.right - wr.left : r.left - wr.left;
    return { midY, edgeX };
  });

  const f = (n) => n.toFixed(1);

  /*
    Single continuous path — no subpath gaps (no M after start):
    MOD01-right → center ↓ MOD02-left → center ↓ MOD03-right → center ↓ MOD04-left
  */
  const d = [
    `M ${f(pts[0].edgeX)},${f(pts[0].midY)}`,
    `H ${f(cx)}`,
    `V ${f(pts[1].midY)}`,
    `H ${f(pts[1].edgeX)}`,
    `H ${f(cx)}`,
    `V ${f(pts[2].midY)}`,
    `H ${f(pts[2].edgeX)}`,
    `H ${f(cx)}`,
    `V ${f(pts[3].midY)}`,
    `H ${f(pts[3].edgeX)}`,
  ].join(' ');

  const terminals = pts.map(p => ({ x: p.edgeX, y: p.midY }));
  return { d, W, H, terminals };
}

/* \u2500\u2500\u2500 iMac-Inspired Monitor Card (MODULE 03) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
function MonitorCard({ node }) {
  return (
    <div
      data-pipeline-card
      className="flex w-full items-center justify-start"
      style={{ willChange: 'transform, opacity', transform: 'translateZ(0)' }}
    >
      <div
        data-pipeline-card-box
        className="relative w-full max-w-[420px] flex flex-col items-center"
        style={{ transform: 'translateZ(0)' }}
      >
        {/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 iMAC BODY \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */}
        <div
          className="w-full transform-gpu flex flex-col"
          style={{
            borderRadius: '16px',
            boxShadow: [
              '0 24px 48px rgba(120,130,140,0.22)',
              '0 8px 16px rgba(120,130,140,0.12)',
              '0 0 0 1px rgba(180,190,200,0.40)',
              '0 1px 0 rgba(0,0,0,0.06)',
            ].join(', '),
            /* Overflow hidden clips the white bezel and blue chin cleanly to the outer rounded corners */
            overflow: 'hidden',
            willChange: 'transform',
          }}
        >
          <div
            className="w-full flex flex-col"
            style={{
              background: 'linear-gradient(180deg, #C1D6CA 0%, #AEC8BB 100%)',
              /* Top padding slightly less for camera, side and bottom padding form the colored border */
              padding: '10px 14px 14px 14px',
            }}
          >
            {/* Facetime camera dot - perfectly centered, minimal */}
            <div className="flex justify-center items-center" style={{ height: '12px', marginBottom: '8px' }}>
              <div
                style={{
                  width: '5px', height: '5px', borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #5c5955 0%, #2a2825 100%)',
                  boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.2)',
                  position: 'relative',
                }}
              >
                <div style={{
                  position: 'absolute', top: '0.5px', left: '0.5px',
                  width: '1px', height: '1px', borderRadius: '50%',
                  background: 'rgba(255,255,255,0.6)',
                }} />
              </div>
            </div>

            {/* RETINA DISPLAY */}
            <div
              className="relative w-full overflow-hidden transform-gpu"
              style={{
                borderRadius: '4px', /* Inner corner radius of the screen */
                /* Vibrant wallpaper gradient inspired by the image */
                background: 'linear-gradient(135deg, #E2F5E6 0%, #96E2A9 30%, #68CC86 60%, #BBEBC5 80%, #AEE3BA 100%)',
                boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.4)',
                minHeight: '220px',
                willChange: 'transform',
              }}
            >
              {/* Screen Content \u2014 Full bleed image of the anomaly dashboard */}
              <img 
                src="/anamoly_dashboard.png" 
                alt="Anomaly Dashboard" 
                className="absolute inset-0 w-full h-full object-cover z-20"
                style={{ pointerEvents: 'none' }}
              />
            </div>
          </div>

          {/* ─── PISTA GREEN CHIN ─── */}
          <div
            className="w-full flex justify-center items-center"
            style={{
              height: '46px',
              /* Smooth pastel green matching the iMac chin */
              background: 'linear-gradient(180deg, #C1D6CA 0%, #AEC8BB 100%)',
              borderTop: '1px solid rgba(0,0,0,0.04)',
            }}
          >
            {/* Apple Logo SVG with etched metal effect */}
            <svg width="18" height="22" viewBox="0 0 170 200" xmlns="http://www.w3.org/2000/svg" style={{ filter: 'drop-shadow(0px 1px 1px rgba(255,255,255,0.4))' }}>
              <path fill="rgba(0,0,0,0.12)" d="M118.5 76.4c-.1-17.6 14.4-26 15-26.4-8.2-12-20.9-13.6-25.5-13.8-10.9-1.1-21.2 6.4-26.7 6.4-5.6 0-14.1-6.1-23.1-6-11.8.1-22.7 6.9-28.8 17.5-12.4 21.4-3.2 53.1 8.9 70.6 5.9 8.5 12.8 17.9 22 17.6 8.8-.4 12.3-5.7 22.9-5.7 10.7 0 13.8 5.7 22.9 5.5 9.4-.2 15.5-8.5 21.3-17 6.7-9.8 9.4-19.2 9.6-19.7-.2-.1-18.4-7-18.5-29zm-16.7-33.1c4.6-5.6 7.7-13.4 6.9-21.2-6.7.3-15.1 4.5-19.9 10.1-4.2 4.9-7.9 12.9-6.9 20.6 7.6.6 15.3-3.9 19.9-9.5z"/>
            </svg>
          </div>
        </div>

        {/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 iMAC PADDLE STAND \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */}
        <div className="flex flex-col items-center transform-gpu" style={{ willChange: 'transform' }}>
          
          {/* Connector joint \u2014 wide and square to match the neck */}
          <div style={{
            width: '90px', height: '6px',
            background: 'linear-gradient(180deg, #A8C4B3 0%, #95B4A3 100%)',
            borderRadius: '0',
            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)',
          }} />

          {/* Paddle arm \u2014 straight, wide vertical rectangle */}
          <div style={{
            width: '90px', height: '54px',
            background: 'linear-gradient(90deg, #9FBEAC 0%, #B6D2BF 30%, #AEC8B7 70%, #8FAEA0 100%)',
            boxShadow: '2px 0 6px rgba(120,115,108,0.14), -2px 0 6px rgba(255,255,255,0.5)',
            borderRadius: '0',
          }} />

          {/* Square rectangular foot */}
          <div style={{
            width: '100px', height: '8px',
            background: 'linear-gradient(180deg, #9EBDAC 0%, #8DAE9D 100%)',
            borderRadius: '2px',
            boxShadow: '0 6px 16px rgba(120,115,108,0.22), 0 2px 4px rgba(120,115,108,0.14), inset 0 1px 0 rgba(255,255,255,0.4)',
          }} />

          {/* Cast shadow */}
          <div style={{
            width: '110px', height: '5px', marginTop: '2px',
            background: 'radial-gradient(ellipse at center, rgba(120,115,108,0.16) 0%, transparent 75%)',
            borderRadius: '50%',
          }} />
        </div>
      </div>
    </div>
  );
}

/* ─── Neumorphic Pipeline Card ───────────────────────────── */
function PipelineCard({ node }) {
  /* Route Module 03 to the dedicated monitor chassis renderer */
  if (node.isMonitorCard) return <MonitorCard node={node} />;

  const isLeft = node.side === 'left';
  const noiseSvg = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.04'/%3E%3C/svg%3E")`;

  return (
    <div
      data-pipeline-card
      className={`flex w-full items-center ${isLeft ? 'justify-start' : 'justify-end'}`}
      /* Cards start invisible — GSAP sets them to opacity:0 via gsap.set() */
      style={{ willChange: 'transform, opacity', transform: 'translateZ(0)' }}
    >
      <div
        data-pipeline-card-box
        className="relative w-full max-w-[420px] rounded-2xl p-1"
        style={
          node.isNeumorphicTexture
            ? {
                boxShadow:
                  '12px 12px 24px rgba(163,177,198,0.40), -12px -12px 24px rgba(255,255,255,0.9)',
                border: '1px solid rgba(255,255,255,0.5)',
                transform: 'translateZ(0)',
                background: 'linear-gradient(135deg, #FAF9F6 0%, #F5F4EE 100%)',
              }
            : {
                boxShadow: '9px 9px 16px rgba(163,177,198,0.35), -9px -9px 16px rgba(255,255,255,0.8)',
                border: '1px solid rgba(255,255,255,0.4)',
                transform: 'translateZ(0)',
                background: '#FAF9F6',
              }
        }
      >
        <div
          className="rounded-xl p-6"
          style={
            node.isNeumorphicTexture
              ? {
                  boxShadow:
                    'inset 3px 3px 6px rgba(163,177,198,0.22), inset -3px -3px 6px rgba(255,255,255,0.85)',
                  backgroundImage: `linear-gradient(135deg, #FAF9F6 0%, #F0EFEB 100%), ${noiseSvg}`,
                  backgroundBlendMode: 'overlay',
                }
              : {
                  boxShadow:
                    'inset 2px 2px 5px rgba(163,177,198,0.15), inset -2px -2px 5px rgba(255,255,255,0.6)',
                  background: '#FAF9F6',
                }
          }
        >
          {/* Module badge + live dot */}
          {!node.hideHeader && (
            <div className="flex items-center justify-between mb-5">
              <span className="label-caps text-[#FF6B00]" style={{ fontSize: '10px' }}>
                {node.id}
              </span>
              <span className="relative flex h-2 w-2">
                <span className="ping-dot absolute inline-flex h-full w-full rounded-full bg-[#FF6B00] opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF6B00]" />
              </span>
            </div>
          )}

          {/* Camera image for MOD01 */}
          {node.image && (
            <div
              className={`w-full rounded-xl overflow-hidden ${
                node.title || (node.specs && node.specs.length > 0) ? 'mb-5' : ''
              }`}
              style={{
                boxShadow: node.isNeumorphicTexture
                  ? 'inset 4px 4px 8px rgba(163,177,198,0.25), inset -4px -4px 8px rgba(255,255,255,0.8)'
                  : 'inset 4px 4px 10px rgba(163,177,198,0.25), inset -4px -4px 10px rgba(255,255,255,0.7)',
                padding: '8px',
                background: '#FAF9F6',
              }}
            >
              <img
                src={node.image}
                alt={node.title || 'Module image'}
                className="w-full h-auto rounded-lg object-cover"
              />
            </div>
          )}

          {/* Icon + title */}
          {node.title && (
            <div className="flex items-start gap-4 mb-5">
              <div
                className="p-3 rounded-xl text-[#FF6B00] flex-shrink-0"
                style={{
                  background: 'rgba(255,107,0,0.07)',
                  boxShadow:
                    'inset 2px 2px 5px rgba(163,177,198,0.2), inset -2px -2px 5px rgba(255,255,255,0.8)',
                  border: '1px solid rgba(255,107,0,0.15)',
                }}
              >
                {node.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#1A1A1A] leading-tight">{node.title}</h3>
                <p className="label-caps text-[#5a4136]/60 mt-1" style={{ fontSize: '9px' }}>
                  {node.subtitle}
                </p>
              </div>
            </div>
          )}

          {/* Optional custom description block */}
          {node.description && (
            <div
              className="py-4 mt-2 text-center rounded-xl bg-[#FAF9F6] border border-[rgba(163,177,198,0.3)]"
              style={{
                boxShadow: 'inset 2px 2px 5px rgba(163,177,198,0.15), inset -2px -2px 5px rgba(255,255,255,0.6)'
              }}
            >
              <span className="font-bold text-[#1A1A1A] tracking-wider text-sm">
                {node.description}
              </span>
            </div>
          )}

          {/* Spec rows */}
          {node.specs && node.specs.length > 0 && (
            <ul className="space-y-2">
              {node.specs.map((s, i) => (
                <li
                  key={i}
                  className={`flex justify-between items-center text-sm py-2 ${
                    i < node.specs.length - 1 ? 'border-b border-[rgba(163,177,198,0.2)]' : ''
                  }`}
                >
                  <span className="text-[#5a4136]/80 text-xs">{s.label}</span>
                  <span
                    className={`font-semibold text-xs flex items-center gap-1.5 ${
                      s.highlight ? 'text-[#FF6B00]' : 'text-[#1A1A1A]'
                    }`}
                  >
                    {s.highlight && (
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="ping-dot absolute inline-flex h-full w-full rounded-full bg-[#FF6B00] opacity-75" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#FF6B00]" />
                      </span>
                    )}
                    {s.value}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Page ───────────────────────────────────────────────── */
export default function HomePage() {
  const pipelineSectionRef = useRef(null);
  const cardsWrapperRef    = useRef(null);
  const drawPathRef        = useRef(null);
  const scrollSectionRef   = useRef(null);
  const firstHeadingRef    = useRef(null);
  const secondHeadingRef   = useRef(null);
  const portfolioImageRef  = useRef(null);
  const [svgData, setSvgData] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Hero typing animation state
  const fullText1 = "India's first AI‑native ";
  const fullText2 = "Product Studio & AI Engineering Lab";
  const [heroText1, setHeroText1] = useState('');
  const [heroText2, setHeroText2] = useState('');
  const [showLine, setShowLine] = useState(false);

  useEffect(() => {
    let current1 = 0;
    const interval1 = setInterval(() => {
      setHeroText1(fullText1.slice(0, current1 + 1));
      current1++;
      if (current1 === fullText1.length) {
        clearInterval(interval1);
        
        let current2 = 0;
        const interval2 = setInterval(() => {
          setHeroText2(fullText2.slice(0, current2 + 1));
          current2++;
          if (current2 === fullText2.length) {
            clearInterval(interval2);
            setTimeout(() => setShowLine(true), 200);
          }
        }, 80); // Speed of second line
      }
    }, 60); // Speed of first line
    
    return () => clearInterval(interval1);
  }, []);

  /* Initialize GSAP performance optimizations on client side after hydration */
  useEffect(() => {
    gsap.ticker.lagSmoothing(0);
    const normalizer = ScrollTrigger.normalizeScroll(true);
    return () => {
      if (normalizer) normalizer.disable();
    };
  }, []);

  /* Compute exact card positions after paint */
  useEffect(() => {
    const compute = () => {
      const result = buildPath(cardsWrapperRef.current);
      if (result) setSvgData(result);
    };
    requestAnimationFrame(() => requestAnimationFrame(compute));

    const ro = new ResizeObserver(() => requestAnimationFrame(compute));
    if (cardsWrapperRef.current) ro.observe(cardsWrapperRef.current);
    return () => ro.disconnect();
  }, []);

  /*
    ── HOOK A: Card reveal animations ──────────────────────────
    Runs ONCE on mount. No dependency on svgData so these
    ScrollTriggers are NEVER duplicated on re-renders.

    Pattern:
      gsap.set() → immediately hides cards (opacity 0, translateY 48px, scale 0.94)
      gsap.to()  → animates to final state when card enters viewport
      power3.out → fast initial response, smooth settle (feels crisp, not sluggish)
  */
  useGSAP(
    () => {
      const cards = gsap.utils.toArray(
        '[data-pipeline-card]',
        pipelineSectionRef.current
      );

      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 60, scale: 0.95, force3D: true },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.0,
            ease: 'power3.out',
            force3D: true,
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
              fastScrollEnd: true,
            },
          }
        );
      });
    },
    { scope: pipelineSectionRef }   /* no dependencies — runs once */
  );

  /*
    ── HOOK B: Fiber draw animation ────────────────────────────
    Runs only when svgData is ready (after card measurement).
    Scoped separately so it can be killed/rebuilt on resize
    without touching the card ScrollTriggers from Hook A.

    scrub: 0.4 → tight-but-smooth: follows scroll within ~0.4s
    of target position, eliminating jitter while still feeling
    physically coupled to the user's input.
  */
  useGSAP(
    () => {
      const path    = drawPathRef.current;
      const section = pipelineSectionRef.current;
      if (!path || !section || !svgData) return;

      const len = path.getTotalLength();
      if (len <= 0) return;

      /* Set dash state before ScrollTrigger fires — prevents flash */
      gsap.set(path, {
        strokeDasharray:  len,
        strokeDashoffset: len,
        force3D:          true,
      });

      gsap.to(path, {
        strokeDashoffset: 0,
        ease:             'none',
        force3D:          true,
        scrollTrigger: {
          trigger:             section,
          start:               'top 55%',
          end:                 'bottom 90%',
          scrub:               1.5,   /* heavy 1.5s dampening for a buttery slow draw */
          invalidateOnRefresh: true,  /* recalculates on window resize */
        },
      });
    },
    { scope: pipelineSectionRef, dependencies: [svgData] }
  );

  /* ─── Heading transition animation on scroll ─── */
  useGSAP(
    () => {
      const firstHeading = firstHeadingRef.current;
      const secondHeading = secondHeadingRef.current;
      if (!firstHeading || !secondHeading) return;

      // First heading: scroll up and fade out
      gsap.to(firstHeading, {
        opacity: 0,
        y: -100,
        scrollTrigger: {
          trigger: firstHeading,
          start: 'center center',
          end: 'bottom center',
          scrub: 1.5,
          invalidateOnRefresh: true,
        },
      });

      // Second heading: scroll in and fade in
      gsap.fromTo(
        secondHeading,
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          scrollTrigger: {
            trigger: secondHeading,
            start: 'top center',
            end: 'center center',
            scrub: 1.5,
            invalidateOnRefresh: true,
          },
        }
      );
    },
    { dependencies: [] }
  );

  /* ─── Portfolio Image Carousel Animation ─── */
  useEffect(() => {
    if (!portfolioImageRef.current) return;

    let imageIndex = 0;

    const rotateImages = () => {
      const nextImageIndex = (imageIndex + 1) % demoImages.length;

      gsap.to(portfolioImageRef.current, {
        opacity: 0,
        duration: 0.2,
        onComplete: () => {
          imageIndex = nextImageIndex;
          setCurrentImageIndex(nextImageIndex);
          gsap.to(portfolioImageRef.current, {
            opacity: 1,
            duration: 0.3,
            ease: 'power2.out',
          });
        },
      });
    };

    const interval = setInterval(rotateImages, 2000);
    gsap.set(portfolioImageRef.current, { opacity: 1 });

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <main className="relative z-10" suppressHydrationWarning>

        {/* ══════════════════════ HERO ═════════════════════════ */}
        <section className="min-h-[90vh] flex flex-col items-center justify-start px-4 sm:px-6 pt-[14vh] sm:pt-[18vh] pb-16">
          <div className="flex flex-col items-center text-center max-w-5xl w-full">

            <div className="status-chip mb-10 sm:mb-24 fade-up">
              <span className="relative flex h-2 w-2">
                <span className="ping-dot absolute inline-flex h-full w-full rounded-full bg-[#FF6B00] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF6B00]" />
              </span>
              <span className="label-caps text-[#FF6B00]" style={{ fontSize: '10px' }}>
                Edge Deployment Active
              </span>
            </div>

            <h1
              className="font-extrabold text-[#1A1A1A] mb-10 leading-[1.06] tracking-tight relative"
              style={{ fontSize: 'clamp(32px, 6vw, 72px)' }}
            >
              {/* Invisible placeholder for layout */}
              <div className="invisible pointer-events-none" aria-hidden="true">
                India's first AI‑native{' '}
                <br className="hidden md:block" />
                <span className="text-[#FF6B00] relative inline-block">
                  Product Studio & AI Engineering Lab
                </span>
              </div>
              
              {/* Actual typing text */}
              <div className="absolute inset-0 top-0 left-0 w-full h-full">
                {heroText1}{' '}
                <br className="hidden md:block" />
                <span className="text-[#FF6B00] relative inline-block">
                  {heroText2}
                  {/* We only render the SVG line once the text finishes, or we let it stroke transition */}
                  <svg
                    className="absolute -bottom-2 left-0 w-full opacity-25"
                    height="8" viewBox="0 0 400 8"
                    preserveAspectRatio="none" fill="none"
                  >
                    <path 
                      d="M0 5 Q100 0 200 5 T400 5" 
                      stroke="#FF6B00" 
                      strokeWidth="2" 
                      strokeDasharray="410"
                      strokeDashoffset={showLine ? 0 : 410}
                      style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.22, 1, 0.36, 1)' }}
                    />
                  </svg>
                </span>
              </div>
            </h1>


          </div>
        </section>

        {/* ══════════════════ PARTNERS & AFFILIATES SECTION ═════════════════ */}
        <section className="w-full py-20 px-4 sm:px-6" style={{ background: '#FAF9F6' }}>
          <style>{`
            @keyframes scroll-logos {
              0% {
                transform: translateX(0);
              }
              100% {
                transform: translateX(-50%);
              }
            }
            
            .logos-scroll-container {
              overflow: hidden;
              position: relative;
            }
            
            .logos-scroll-container::before {
              content: '';
              position: absolute;
              left: 0;
              top: 0;
              bottom: 0;
              width: 100px;
              background: linear-gradient(90deg, rgba(250, 249, 246, 1) 0%, rgba(250, 249, 246, 0) 100%);
              z-index: 10;
            }
            
            .logos-scroll-container::after {
              content: '';
              position: absolute;
              right: 0;
              top: 0;
              bottom: 0;
              width: 100px;
              background: linear-gradient(90deg, rgba(250, 249, 246, 0) 0%, rgba(250, 249, 246, 1) 100%);
              z-index: 10;
            }
            
            .logos-scroll-wrapper {
              display: flex;
              animation: scroll-logos 15s linear infinite;
              gap: 2rem;
              perspective: 1000px;
            }
            
            .logo-item {
              display: flex;
              align-items: center;
              justify-content: center;
              flex-shrink: 0;
              width: 120px;
              height: 120px;
              filter: grayscale(100%);
              transition: filter 0.3s ease;
              cursor: pointer;
              transform-style: preserve-3d;
            }
            
            .logo-item:hover {
              filter: grayscale(0%);
            }
            
            .logo-item img {
              max-width: 100%;
              max-height: 100%;
              object-fit: contain;
            }
          `}</style>
          
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <p className="text-sm md:text-base text-[#5a4136]/60 font-medium tracking-wide">
                Who are backing us
              </p>
            </div>
            
            <div className="logos-scroll-container">
              <div className="logos-scroll-wrapper">
                {/* NVIDIA Logo */}
                <div className="logo-item">
                  <img src="/NVEDIA LOGO.png" alt="NVIDIA" />
                </div>
                
                {/* India 2047 Logo */}
                <div className="logo-item">
                  <img src="/INDIA2047-LOGO-NEW.png" alt="India 2047" />
                </div>
                
                {/* IIT Roorkee Logo */}
                <div className="logo-item">
                  <img src="/IITROORKE-LOGO.png" alt="IIT Roorkee" />
                </div>
                
                {/* DPIIT Logo */}
                <div className="logo-item">
                  <img src="/DPIIT-LOGO.png" alt="DPIIT" />
                </div>
                
                {/* DSH Ventures Logo */}
                <div className="logo-item">
                  <img src="/DSH-VENTURS LOGO.png" alt="DSH Ventures" />
                </div>
                
                {/* MITS Gwalior Logo */}
                <div className="logo-item">
                  <img src="/MITSGWALIOR-LOGO.png" alt="MITS Gwalior" />
                </div>
                
                {/* Razorpay Logo */}
                <div className="logo-item">
                  <img src="/RAZORPAY-LOGO.png" alt="Razorpay" />
                </div>
                
                {/* Sarvam Logo */}
                <div className="logo-item">
                  <img src="/SARVAM-LOGO.png" alt="Sarvam" />
                </div>

                {/* Duplicate logos for seamless loop */}
                {/* NVIDIA Logo */}
                <div className="logo-item">
                  <img src="/NVEDIA LOGO.png" alt="NVIDIA" />
                </div>
                
                {/* India 2047 Logo */}
                <div className="logo-item">
                  <img src="/INDIA2047-LOGO-NEW.png" alt="India 2047" />
                </div>
                
                {/* IIT Roorkee Logo */}
                <div className="logo-item">
                  <img src="/IITROORKE-LOGO.png" alt="IIT Roorkee" />
                </div>
                
                {/* DPIIT Logo */}
                <div className="logo-item">
                  <img src="/DPIIT-LOGO.png" alt="DPIIT" />
                </div>
                
                {/* DSH Ventures Logo */}
                <div className="logo-item">
                  <img src="/DSH-VENTURS LOGO.png" alt="DSH Ventures" />
                </div>
                
                {/* MITS Gwalior Logo */}
                <div className="logo-item">
                  <img src="/MITSGWALIOR-LOGO.png" alt="MITS Gwalior" />
                </div>
                
                {/* Razorpay Logo */}
                <div className="logo-item">
                  <img src="/RAZORPAY-LOGO.png" alt="Razorpay" />
                </div>
                
                {/* Sarvam Logo */}
                <div className="logo-item">
                  <img src="/SARVAM-LOGO.png" alt="Sarvam" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════ PIPELINE SECTION ═════════════════ */}
        <section
          ref={pipelineSectionRef}
          className="relative py-16 sm:py-28 px-4 sm:px-6 md:px-20"
          style={{ background: '#FAF9F6' }}
        >
          {/* Section header */}
          <div className="relative z-10 text-center mb-24" ref={firstHeadingRef}>
            <h2 className="text-3xl md:text-4xl font-normal text-[#1A1A1A] tracking-normal leading-relaxed" style={{ fontFamily: 'Georgia, serif', letterSpacing: '0.02em' }}>
              A group of young, AI-native<br className="hidden md:block" />engineers and researchers
            </h2>
          </div>

          {/* Wrapper: SVG backdrop + card stack */}
          <div
            ref={cardsWrapperRef}
            className="relative max-w-5xl mx-auto"
          >

            {/* ══ SVG Optical Fiber Backbone ══════════════════════
              Three-layer compositing system:

              LAYER 1 — Ghost track
                Always visible, very low opacity. Draws the full
                route so users can anticipate where the path goes.

              LAYER 2 — Live electric pulse  (CSS @keyframes)
                Dashes race along the entire path independently of
                scroll — simulating live current between modules.
                Uses CSS animation instead of GSAP to avoid
                conflicting with the scrub tween on the draw layer.

              LAYER 3 — GSAP draw core  (scroll-scrubbed)
                Bright orange glow that draws from MOD01 → MOD04
                as the viewport progresses through the section.
                Uses CSS drop-shadow (GPU-composited) instead of
                SVG feGaussianBlur (CPU-rendered) for zero paint lag.
            */}
            <svg
              viewBox={svgData ? `0 0 ${svgData.W} ${svgData.H}` : '0 0 800 1200'}
              className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
              style={{ transform: 'translateZ(0)', willChange: 'transform' }}
            >
              {svgData && (
                <>
                  {/* ─ LAYER 1: ghost track ─ */}
                  <path
                    d={svgData.d}
                    fill="none"
                    stroke="rgba(255,107,0,0.1)"
                    strokeWidth="2"
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                  />

                  {/* ─ LAYER 2: live electric pulse (CSS-only, no GSAP) ─ */}
                  <path
                    d={svgData.d}
                    fill="none"
                    stroke="rgba(255,215,80,0.72)"
                    strokeWidth="1.5"
                    strokeLinecap="butt"
                    strokeLinejoin="miter"
                    className="fiber-pulse"
                    style={{
                      /*
                        CSS drop-shadow is GPU-composited (unlike SVG filters).
                        This is the key to keeping the electric pulse smooth
                        even on mid-range hardware.
                      */
                      filter: 'drop-shadow(0 0 3px rgba(255,200,60,0.9))',
                      transform: 'translateZ(0)',
                    }}
                  />

                  {/* ─ LAYER 3: GSAP draw core ─ */}
                  <path
                    ref={drawPathRef}
                    d={svgData.d}
                    fill="none"
                    stroke="#FF6B00"
                    strokeWidth="2.5"
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                    style={{
                      /*
                        Two CSS drop-shadows = inner sharp glow + outer wide bloom.
                        Pure GPU — no SVG filter performance penalty.
                      */
                      filter:
                        'drop-shadow(0 0 10px rgba(255,107,0,0.9)) ' +
                        'drop-shadow(0 0 4px #FF6B00)',
                      willChange: 'stroke-dashoffset',
                      transform:  'translateZ(0)',
                    }}
                  />

                  {/* ─ Terminal junction dots ─ */}
                  {svgData.terminals.map((t, i) => (
                    <g key={i}>
                      {/* outer ring pulse */}
                      <circle
                        cx={t.x}
                        cy={t.y}
                        r="8"
                        fill="none"
                        stroke="rgba(255,107,0,0.2)"
                        strokeWidth="1"
                        className="terminal-dot"
                        style={{ animationDelay: `${i * 0.35}s` }}
                      />
                      {/* solid core */}
                      <circle
                        cx={t.x}
                        cy={t.y}
                        r="4"
                        fill="#FF6B00"
                        style={{
                          filter: 'drop-shadow(0 0 4px #FF6B00)',
                          transform: 'translateZ(0)',
                        }}
                      />
                    </g>
                  ))}
                </>
              )}
            </svg>

            {/* ══ Module Cards ═══════════════════════════════════ */}
            {/* Cards removed */}
          </div>
        </section>

        {/* ══════════════════ SMOOTH SCROLL SECTION ═════════════════ */}
        <section ref={scrollSectionRef} className="w-full py-48 px-4 sm:px-6" style={{ background: '#FAF9F6' }}>
          <div className="max-w-7xl mx-auto text-center" ref={secondHeadingRef}>
            <h2 className="text-3xl md:text-4xl font-normal text-[#1A1A1A] tracking-normal leading-relaxed" style={{ fontFamily: 'Georgia, serif', letterSpacing: '0.02em' }}>
              We help legacy enterprises<br className="hidden md:block" />become AI‑native
            </h2>
          </div>
        </section>

        {/* ══════════════════════ PORTFOLIO & RESEARCH SECTION ═════════════════ */}
        <section className="w-full py-24 px-4 sm:px-6" style={{ background: '#FAF9F6' }}>
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Portfolio Card */}
              <Link
                href="/portfolio"
                className="relative w-full rounded-3xl p-8 overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-xl block"
                style={{
                  boxShadow: '12px 12px 24px rgba(163,177,198,0.35), -12px -12px 24px rgba(255,255,255,0.8)',
                  border: '1px solid rgba(255,255,255,0.4)',
                  background: 'linear-gradient(135deg, #FAF9F6 0%, #F5F4EE 100%)',
                }}
              >
                <div className="flex justify-between items-start mb-12">
                  <div>
                    <p className="text-xs font-semibold text-[#5a4136]/60 tracking-widest uppercase mb-2">Client Portfolio</p>
                    <h3 className="text-4xl md:text-5xl font-bold text-[#1A1A1A]">Portfolio</h3>
                  </div>
                  <div className="w-12 h-12 rounded-full border-2 border-[#1A1A1A]/20 flex items-center justify-center group-hover:border-[#FF6B00] transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#1A1A1A] group-hover:text-[#FF6B00] transition-colors">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </div>
                </div>
                
                <p className="text-[#5a4136]/70 text-base leading-relaxed mb-8">
                  Discover the products and platforms we've built across the sectors.
                </p>
                
                <div className="w-full h-80 rounded-2xl overflow-hidden" style={{
                  boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.05)',
                  background: '#ffffff',
                }}>
                  <img
                    ref={portfolioImageRef}
                    src={demoImages[currentImageIndex]}
                    alt="Portfolio Demo"
                    className="w-full h-full object-cover"
                    style={{ opacity: 1 }}
                  />
                </div>
              </Link>

              {/* Research Card */}
              <Link
                href="/research"
                className="relative w-full rounded-3xl p-8 overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-xl block"
                style={{
                  boxShadow: '12px 12px 24px rgba(163,177,198,0.35), -12px -12px 24px rgba(255,255,255,0.8)',
                  border: '1px solid rgba(255,255,255,0.4)',
                  background: 'linear-gradient(135deg, #FAF9F6 0%, #F5F4EE 100%)',
                }}
              >
                <div className="flex justify-between items-start mb-12">
                  <div>
                    <h3 className="text-4xl md:text-5xl font-bold text-[#1A1A1A]">Research</h3>
                  </div>
                  <div className="w-12 h-12 rounded-full border-2 border-[#1A1A1A]/20 flex items-center justify-center group-hover:border-[#FF6B00] transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#1A1A1A] group-hover:text-[#FF6B00] transition-colors">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </div>
                </div>
                
                <p className="text-[#5a4136]/70 text-base leading-relaxed mb-8">
                  Explore our AI research, experiments, and open-source tools built at the frontier of intelligence.
                </p>
                
                <div className="w-full h-80 rounded-2xl overflow-hidden" style={{
                  boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.05)',
                  background: '#ffffff',
                }}>
                  <video
                    className="w-full h-full object-cover"
                    src="/product.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    aria-label="AI research video preview"
                    style={{ transform: 'scale(1.12)', transformOrigin: 'center' }}
                  />
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* ══════════════════════ SEO JSON-LD (Invisible to Users, Visible to Crawlers) ═════════════════ */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Product",
              "name": "OneKByte Scalable AI-Powered CCTV Surveillance System",
              "description": "Our edge AI platform transforms any existing IP camera into a smart surveillance node, delivering enterprise-grade security at a fraction of the cost of traditional systems. Connect to any existing IP or analog CCTV camera via RTSP for real-time anomaly detection, zero cloud dependency edge AI processing, and enterprise scaling.",
              "brand": {
                "@type": "Brand",
                "name": "OneKByte"
              },
              "category": "AI Surveillance & Smart Cameras",
              "mainEntityOfPage": {
                "@type": "WebPage",
                "@id": "https://onekbyte.ai"
              },
              "featureList": [
                "Edge AI Processing — Zero Cloud Dependency with NVIDIA Jetson-powered edge compute device processes under 50ms.",
                "Real-Time Anomaly Detection — Precision detection for armed intrusions, theft patterns, and suspicious loitering, reducing false alarms by 80%.",
                "Cost-Effective CCTV Security — Connect to any existing IP or analog CCTV camera via RTSP with no camera replacements needed.",
                "Enterprise Scaling — Manage hundreds of camera nodes from a single centralized web dashboard."
              ]
            })
          }}
        />

      </main>
    </>
  );
}
