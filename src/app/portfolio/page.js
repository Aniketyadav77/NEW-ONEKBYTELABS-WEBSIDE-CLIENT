'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import ArgusHero from './ArgusHero';

const ARCH_COPY = 'Argus integrates directly into existing IP CCTV networks without replacing legacy camera infrastructure. Operating autonomously at the edge, it transforms passive security streams into zero-latency threat detection vectors.'.split(' ');

export default function ArgusProductPage() {
  const shutterTrackRef = useRef(null);
  const shutterFrameRef = useRef(null);
  const shutterVideoRef = useRef(null);
  const archTrackRef = useRef(null);
  const archBlockRef = useRef(null);

  // Scroll-driven shutter: only clip-path is animated, never scale or translate.
  useEffect(() => {
    const track = shutterTrackRef.current;
    const frame = shutterFrameRef.current;
    if (!track || !frame) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Share of the track's scroll range the shutter takes to open fully.
    // Smaller = opens with less scrolling. The rest of the track is the hold.
    const OPEN_WITHIN = 0.1;
    const easeOut = (t) => 1 - (1 - t) ** 3;
    let current = 0;
    let target = 0;
    let latched = false; // once fully open it stays open, in both scroll directions
    let frameId;
    let running = false;

    const readTarget = () => {
      const { top, height } = track.getBoundingClientRect();
      const range = height - window.innerHeight;
      const p = range > 0 ? Math.min(1, Math.max(0, -top / range)) : 1;
      target = latched ? 1 : easeOut(Math.min(1, p / OPEN_WITHIN));
      if (target > 0.999) { target = 1; latched = true; }
    };

    const tick = () => {
      current += (target - current) * 0.3; // rAF lerp: smooths the motion without lagging behind
      if (Math.abs(target - current) < 0.0005) current = target;
      frame.style.setProperty('--s', current.toFixed(4));
      if (current !== target) frameId = requestAnimationFrame(tick);
      else { frameId = undefined; running = false; }
    };

    const onScroll = () => {
      readTarget();
      if (!running) { running = true; frameId = requestAnimationFrame(tick); }
    };

    readTarget();
    current = target;
    frame.style.setProperty('--s', current.toFixed(4));
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);

  // Word-by-word reveal: scroll position lights the copy one word at a time.
  useEffect(() => {
    const track = archTrackRef.current;
    const block = archBlockRef.current;
    if (!track || !block) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let current = 0;
    let target = 0;
    let frameId;
    let running = false;

    const readTarget = () => {
      const { top, height } = track.getBoundingClientRect();
      // The words are all lit by 80% of the pinned range; the remaining 20% holds
      // the finished paragraph still before the section releases.
      const range = height - window.innerHeight;
      const p = range > 0 ? Math.min(1, Math.max(0, -top / range)) : 1;
      target = Math.min(1, p / 0.8);
    };

    const tick = () => {
      current += (target - current) * 0.25;
      if (Math.abs(target - current) < 0.0005) current = target;
      block.style.setProperty('--w', current.toFixed(4));
      if (current !== target) frameId = requestAnimationFrame(tick);
      else { frameId = undefined; running = false; }
    };

    const onScroll = () => {
      readTarget();
      if (!running) { running = true; frameId = requestAnimationFrame(tick); }
    };

    readTarget();
    current = target;
    block.style.setProperty('--w', current.toFixed(4));
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);

  // Play the demo only while it is on screen.
  useEffect(() => {
    const frame = shutterFrameRef.current;
    if (!frame) return;
    const observer = new IntersectionObserver(([entry]) => {
      const video = shutterVideoRef.current;
      if (!video) return;
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.01 });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen bg-black text-[#1A1A1A] selection:bg-[#FF6B00] selection:text-black">
      <style>{`
        .argus-shutter-track { height: 140vh; }
        .argus-shutter-frame {
          /* Closed: a thin slit sitting below the centre line, about 63vw wide.
             Open: the full viewport. Only clip-path animates. */
          --s: 0; --ix0: 18.5; --top0: 58; --bottom0: 40;
          position: relative;
          width: 100vw;
          height: 100svh;
          background: #000;
          outline: 1px solid rgba(255, 255, 255, .08);
          outline-offset: -1px;
          clip-path: inset(
            calc((1 - var(--s)) * var(--top0) * 1%)
            calc((1 - var(--s)) * var(--ix0) * 1%)
            calc((1 - var(--s)) * var(--bottom0) * 1%)
          );
          will-change: clip-path;
        }
        @media (max-width: 639px) {
          .argus-shutter-track { height: 120vh; }
          .argus-shutter-frame { --ix0: 6; }
        }
        .argus-arch-track { height: 230vh; }
        .argus-arch-copy { --w: 0; }
        .argus-arch-word {
          /* Each word lights as the scroll progress passes its index. */
          opacity: clamp(.12, calc(var(--w) * var(--n) - var(--i)), 1);
          transition: none;
        }
        @media (max-width: 639px) { .argus-arch-track { height: 185vh; } }
        @media (prefers-reduced-motion: reduce) {
          .argus-arch-track { height: auto; }
          .argus-arch-pin { position: static; height: auto; padding: 18vh 0; }
          .argus-arch-word { opacity: 1; }
          .argus-shutter-track { height: auto; }
          .argus-shutter-pin { position: static; height: auto; }
          .argus-shutter-frame { --s: 1; clip-path: none; }
        }
      `}</style>

      <ArgusHero />

      {/* Everything after the hero is opaque and stacked above the fixed video */}
      <div className="relative z-10 bg-[#FAF9F6] hardware-grid">
      {/* Shutter: a flat black frame that opens from its centre on scroll */}
      <section ref={shutterTrackRef} className="argus-shutter-track relative w-full bg-[#1e2124]">
        <div className="argus-shutter-pin sticky top-0 h-[100svh] overflow-hidden">
          <div ref={shutterFrameRef} className="argus-shutter-frame">
            <video
              ref={shutterVideoRef}
              className="absolute inset-0 h-full w-full object-cover"
              src="/argus_video_1.mp4"
              poster="/argus_video_1_poster.jpg"
              loop
              muted
              playsInline
              preload="metadata"
              aria-label="Argus product demonstration"
            />
          </div>
        </div>
      </section>

      {/* Architecture copy, lit word by word while pinned */}
      <section ref={archTrackRef} className="argus-arch-track relative w-full bg-[#1e2124]">
        <div className="argus-arch-pin sticky top-0 flex h-[100svh] items-center justify-center px-6 sm:px-10">
          <p ref={archBlockRef} className="argus-arch-copy mx-auto max-w-5xl text-center text-2xl font-light leading-snug tracking-tight text-[#e8e8e8] sm:text-4xl md:text-5xl">
            {ARCH_COPY.map((word, i) => (
              <span key={i} className="argus-arch-word" style={{ '--i': i, '--n': ARCH_COPY.length }}>{word} </span>
            ))}
          </p>
        </div>
      </section>

      <section className="px-4 py-28 text-center sm:px-8 md:px-16">
        <div className="mx-auto max-w-3xl">
          <div className="mb-4 font-mono text-xs uppercase tracking-widest text-[#FF6B00]">GET STARTED WITH ARGUS</div>
          <h2 className="mb-6 text-4xl font-extrabold tracking-tight text-[#1A1A1A] sm:text-6xl">Deploy Argus in Your Security Infrastructure</h2>
          <p className="mb-10 text-lg font-light leading-relaxed text-black/65">Connect Argus to your existing surveillance feed within hours. Experience real-time AI threat detection with sub-50ms response latency.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="bg-[#FF6B00] px-10 py-5 text-xs font-bold uppercase tracking-widest text-white transition-all hover:bg-[#1A1A1A]">Request Hardware Eval Unit</Link>
            <Link href="/contact" className="border border-black/30 px-10 py-5 text-xs font-bold uppercase tracking-widest text-[#1A1A1A] transition-all hover:border-black">Contact AI Engineering Team</Link>
          </div>
        </div>
      </section>
      </div>
    </main>
  );
}
