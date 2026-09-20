'use client';

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { Inter_Tight } from 'next/font/google';

// ── Config ──────────────────────────────────────────────────────────────
const BRAND = 'Argus';
const COMPANY = 'OneKByte Labs';
const VIDEO_SRC = '/globe_video.mp4';
const POSTER_SRC = '/globe_poster.jpg';
const LOOP_VIDEO = false; // false = play the zoom-to-India intro once and hold the last frame
const IDLE_FLICKER = false; // true = every 6-10s one random letter dips briefly
const META = [
  'YOU ARE NOW ENTERING',
  'TIME: 3 MNS SCROLL TO EXPLORE',
  'AI-POWERED SURVEILLANCE & MANAGEMENT PLATFORM',
  `COPYRIGHT ©2026 ${COMPANY.toUpperCase()}`,
];
const CATEGORY = 'SOFTWARE';
const NEXT_HEADLINE = 'Thousands of Cameras. One Threat Matrix.';
const NEXT_SUBLABEL = 'The autonomous operating system for proactive surveillance & real-time edge intelligence';

// The wordmark is fitted to the viewport width, but never taller than this share
// of the viewport height — that is what keeps clear air between it and the navbar.
const WORDMARK_MAX_VH = 0.62;

const LETTER_DELAYS = [0, 140, 60, 220, 100];
const FLICKER_MS = 1560;
const FLICKER_START_FALLBACK_MS = 300;

const interTight = Inter_Tight({ subsets: ['latin'], variable: '--font-inter-tight', display: 'swap' });

// True when the visitor asked for reduced data: show the poster, skip the video.
const liteStore = {
  subscribe(onChange) {
    const query = window.matchMedia('(prefers-reduced-data: reduce)');
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  },
  get() {
    return navigator.connection?.saveData === true || window.matchMedia('(prefers-reduced-data: reduce)').matches;
  },
  getServer() { return false; },
};

// Sets the text's font-size so its rendered width equals the container width.
function useFitText(boxRef, textRef) {
  useLayoutEffect(() => {
    const box = boxRef.current;
    const text = textRef.current;
    if (!box || !text) return;
    let frame; 

    const fit = () => {
      frame = undefined;
      const target = box.clientWidth;
      text.style.fontSize = '100px';
      const natural = text.firstElementChild.getBoundingClientRect().width;
      if (!natural || !target) return;
      // Cap the size by height so the word always clears the navbar.
      const heightCap = window.innerHeight * WORDMARK_MAX_VH;
      text.style.fontSize = `${Math.min((target / natural) * 100, heightCap)}px`;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(fit); };

    fit();
    document.fonts?.ready.then(schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(box);
    return () => {      +
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [boxRef, textRef]);
}

// Publishes p = clamp(scrollY / innerHeight, 0, 1) as the CSS variable --p.
function useScrollProgress(targetRef) {
  useEffect(() => {
    const target = targetRef.current;
    if (!target) return;
    let frame;
    const update = () => {
      frame = undefined;
      const p = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
      target.style.setProperty('--p', p.toFixed(4));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [targetRef]);
}

export default function ArgusHero() {
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const heroRef = useRef(null);
  const videoRef = useRef(null);
  const fitBoxRef = useRef(null);
  const wordmarkRef = useRef(null);

  const liteMode = useSyncExternalStore(liteStore.subscribe, liteStore.get, liteStore.getServer);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const stageOn = videoPlaying || liteMode;
  const [lit, setLit] = useState(false);
  const [flickerDone, setFlickerDone] = useState(false);

  useFitText(fitBoxRef, wordmarkRef);
  useScrollProgress(rootRef);

  // Start the bulb flicker on canplay, or after 300ms, whichever is first.
  useEffect(() => {
    const timer = window.setTimeout(() => setLit(true), FLICKER_START_FALLBACK_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!lit) return;
    const timer = window.setTimeout(() => setFlickerDone(true), FLICKER_MS + Math.max(...LETTER_DELAYS) + 80);
    return () => window.clearTimeout(timer);
  }, [lit]);

  // Optional: an occasional single-letter dip once the intro has settled.
  useEffect(() => {
    if (!IDLE_FLICKER || !flickerDone) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer;
    const queue = () => {
      timer = window.setTimeout(() => {
        const letters = wordmarkRef.current?.querySelectorAll('.argus-bulb');
        const letter = letters?.[Math.floor(Math.random() * letters.length)];
        letter?.classList.add('is-dip');
        timer = window.setTimeout(() => { letter?.classList.remove('is-dip'); queue(); }, 120);
      }, 6000 + Math.random() * 4000);
    };
    queue();
    return () => window.clearTimeout(timer);
  }, [flickerDone]);

  // Hide and pause the fixed video once the shutter panel fully covers it.
  useEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    if (!hero || !stage) return;
    const observer = new IntersectionObserver(([entry]) => {
      const video = videoRef.current;
      stage.style.visibility = entry.isIntersecting ? 'visible' : 'hidden';
      if (!video) return;
      if (!entry.isIntersecting) video.pause();
      else if (!video.ended) video.play().catch(() => {});
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [liteMode]);

  return (
    <div ref={rootRef} className={`argus-hero-root ${interTight.variable}`}>
      <style>{`
        .argus-hero-root { --p: 0; }
        .argus-stage { opacity: 0; transition: opacity 1400ms cubic-bezier(.4, 0, .2, 1); }
        .argus-stage.is-on { opacity: 1; }
        .argus-hero-copy { transform: translate3d(0, calc(var(--p) * -12vh), 0); will-change: transform; }
        .argus-meta { opacity: calc(1 - var(--p) / 0.4); }
        .argus-sans { font-family: var(--font-inter-tight), 'Neue Montreal', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif; }
        .argus-wordmark { margin: 0; padding-bottom: .18em; color: #d9d9d9; font-weight: 500; letter-spacing: -0.05em; line-height: .8; white-space: nowrap; }
        .argus-word { display: inline-block; }
        .argus-bulb { display: inline-block; opacity: 0; }
        .argus-bulb.is-lit { animation: argus-bulb-a ${FLICKER_MS}ms steps(1, end) both; }
        .argus-bulb.is-lit.is-alt { animation-name: argus-bulb-b; }
        .argus-bulb.is-done { animation: none; opacity: 1; }
        .argus-bulb.is-dip { opacity: .6; }
        @keyframes argus-bulb-a {
          0% { opacity: 0; text-shadow: 0 0 0 transparent; }
          6% { opacity: .9; text-shadow: 0 0 40px rgba(255, 255, 255, .35); }
          8% { opacity: .05; text-shadow: 0 0 0 transparent; }
          14% { opacity: .7; } 16% { opacity: 0; }
          24% { opacity: 1; text-shadow: 0 0 40px rgba(255, 255, 255, .35); }
          28% { opacity: .15; text-shadow: 0 0 0 transparent; }
          34% { opacity: .85; } 38% { opacity: .3; }
          46% { opacity: 1; text-shadow: 0 0 40px rgba(255, 255, 255, .35); }
          52% { opacity: .6; }
          60%, 100% { opacity: 1; text-shadow: 0 0 0 transparent; }
        }
        @keyframes argus-bulb-b {
          0% { opacity: 0; text-shadow: 0 0 0 transparent; }
          10% { opacity: .6; } 12% { opacity: 0; }
          20% { opacity: 1; text-shadow: 0 0 40px rgba(255, 255, 255, .35); }
          23% { opacity: .1; text-shadow: 0 0 0 transparent; }
          31% { opacity: .9; } 36% { opacity: .2; }
          44% { opacity: 1; text-shadow: 0 0 40px rgba(255, 255, 255, .35); }
          50% { opacity: .4; text-shadow: 0 0 0 transparent; }
          58% { opacity: .95; }
          66%, 100% { opacity: 1; text-shadow: 0 0 0 transparent; }
        }
        .argus-slats { background: repeating-linear-gradient(to bottom, rgba(255, 255, 255, .06) 0 1px, transparent 1px 7px); }
        @media (prefers-reduced-motion: reduce) {
          .argus-bulb, .argus-bulb.is-lit { animation: none; opacity: 1; }
          .argus-stage { transition: none; }
          .argus-hero-copy { transform: none; }
        }
      `}</style>

      {/* Fixed backdrop: never moves, scales or transforms on scroll */}
      <div ref={stageRef} aria-hidden="true" className={`argus-stage fixed inset-0 z-0 bg-black ${stageOn ? 'is-on' : ''}`}>
        {!liteMode && (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src={VIDEO_SRC}
            poster={POSTER_SRC}
            autoPlay
            muted
            playsInline
            loop={LOOP_VIDEO}
            preload="auto"
            onCanPlay={() => setLit(true)}
            onPlaying={() => setVideoPlaying(true)}
          />
        )}
        {liteMode && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="absolute inset-0 h-full w-full object-cover" src={POSTER_SRC} alt="" />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.35)_0%,rgba(0,0,0,0.35)_45%,rgba(0,0,0,0.75)_100%)]" />
      </div>

      {/* Hero content: scrolls away naturally over the still video */}
      <section ref={heroRef} className="argus-sans relative z-10 flex h-[100svh] flex-col justify-end">
        <div className="argus-hero-copy px-[2vw] pb-[4vh]">
          <ul className="argus-meta mb-[1.2vw] grid grid-cols-2 gap-x-4 gap-y-5 md:ml-auto md:w-1/2 md:grid-cols-4">
            {META.map((item) => (
              <li key={item} className="max-w-[16ch] border-l border-white/50 pl-3 text-[13px] uppercase leading-[1.15] tracking-[0.02em] text-[#e8e8e8] md:text-[14px]">
                {item}
              </li>
            ))}
          </ul>
          <div ref={fitBoxRef} className="w-[97%]">
            <h1 ref={wordmarkRef} aria-label={BRAND} className="argus-wordmark">
              <span className="argus-word">
                {BRAND.split('').map((letter, i) => (
                  <span
                    key={i}
                    aria-hidden="true"
                    className={`argus-bulb ${i % 2 ? 'is-alt' : ''} ${lit ? 'is-lit' : ''} ${flickerDone ? 'is-done' : ''}`}
                    style={{ animationDelay: `${LETTER_DELAYS[i % LETTER_DELAYS.length]}ms` }}
                  >
                    {letter}
                  </span>
                ))}
              </span>
            </h1>
          </div>
        </div>
      </section>

      {/* Shutter panel: opaque, rises over the fixed video */}
      <section className="argus-sans relative z-10 flex min-h-screen flex-col bg-[#1e2124] text-[#d9d9d9]">
        <div aria-hidden="true" className="argus-slats h-7 border-t border-white/12" />
        <div className="grid grid-cols-3 items-center px-[2vw] pt-6 text-[13px] uppercase tracking-[0.02em] sm:text-[16px] md:text-[20px]">
          <span>{CATEGORY}</span>
          <span className="text-center">[{BRAND.toUpperCase()}]</span>
          <Link href="/contact" className="justify-self-end transition-colors duration-300 hover:text-white">GET STARTED</Link>
        </div>
        <div className="relative flex flex-1 items-center justify-center px-[6vw] py-24">
          <ol aria-hidden="true" className="absolute left-[2vw] top-1/2 flex -translate-y-1/2 flex-col gap-6 text-[11px] tracking-[0.2em] text-white/25">
            {['A', 'B', 'C', 'D'].map((l) => <li key={l}>{l}</li>)}
          </ol>
          <div className="text-center">
            <h2
              className="mx-auto max-w-[16ch] text-balance font-normal leading-[1.02] tracking-[-0.04em] text-[#eeeeee]"
              style={{ fontSize: 'clamp(34px, 6.8vw, 150px)' }}
            >
              {NEXT_HEADLINE}
            </h2>
            <p className="mx-auto mt-8 max-w-xl text-[12px] uppercase leading-relaxed tracking-[0.18em] text-white/45 sm:text-[13px]">{NEXT_SUBLABEL}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
