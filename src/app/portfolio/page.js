'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';

export default function ArgusProductPage() {
  const videoStageRef = useRef(null);

  useEffect(() => {
    let animationFrame;
    let lastScrollY = window.scrollY;
    let scrollingUp = false;

    const updateVideoFrame = () => {
      const stage = videoStageRef.current;
      if (stage) {
        const { top, height } = stage.getBoundingClientRect();
        const progress = Math.max(-1, Math.min(1, ((window.innerHeight / 2) - (top + height / 2)) / window.innerHeight));
        stage.style.setProperty('--frame-lift', `${(progress * -22) - (scrollingUp ? 12 : 0)}px`);
        stage.style.setProperty('--frame-tilt-x', `${(progress * 6) + (scrollingUp ? 4 : 0)}deg`);
        stage.style.setProperty('--frame-tilt-y', `${progress * -2.5}deg`);
      }
      animationFrame = undefined;
    };

    const onScroll = () => {
      scrollingUp = window.scrollY < lastScrollY;
      lastScrollY = window.scrollY;
      if (!animationFrame) animationFrame = window.requestAnimationFrame(updateVideoFrame);
    };

    updateVideoFrame();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#FAF9F6] hardware-grid text-[#1A1A1A] selection:bg-[#FF6B00] selection:text-black">
      <style>{`
        .argus-video-stage { --frame-lift: 0px; --frame-tilt-x: 0deg; --frame-tilt-y: 0deg; position: relative; perspective: 1600px; }
        .argus-video-stage::before { content: ''; position: absolute; inset: 8% 5%; z-index: 0; border-radius: 2.5rem; background: radial-gradient(ellipse, rgba(116, 104, 91, .24), transparent 68%); filter: blur(28px); }
        .argus-video-frame { position: relative; z-index: 1; border: 1px solid rgba(255, 255, 255, .92); background: linear-gradient(145deg, #fff 0%, #e5e1d9 48%, #c9c4bb 100%); box-shadow: 26px 30px 58px rgba(79, 72, 62, .42), -20px -20px 42px rgba(255, 255, 255, .98), inset 3px 3px 6px rgba(255, 255, 255, .95), inset -4px -4px 9px rgba(121, 112, 99, .28); transform: translate3d(0, var(--frame-lift), 0) rotateX(var(--frame-tilt-x)) rotateY(var(--frame-tilt-y)); transform-style: preserve-3d; transition: transform 220ms cubic-bezier(.22, 1, .36, 1); will-change: transform; }
      `}</style>

      <section className="relative flex min-h-[90vh] flex-col justify-between overflow-hidden border-b border-black/10 bg-[#FAF9F6] px-4 pb-16 pt-28 sm:px-8 md:px-16">
        <div className="relative z-10 border-b border-black/10 pb-4"><span className="block h-2 w-2 rounded-full bg-[#FF6B00] animate-ping" /></div>
        <div className="relative z-10 my-auto py-12">
          <h1 className="select-none text-[22vw] font-black uppercase leading-none tracking-tighter text-[#1A1A1A] sm:text-[20vw] md:text-[18vw] xl:text-[220px]">ARGUS</h1>
          <div className="mt-4 grid grid-cols-1 items-end gap-6 md:grid-cols-12">
            <p className="text-xl font-light leading-snug tracking-tight text-[#1A1A1A]/90 sm:text-2xl md:col-span-8 md:text-3xl">The Autonomous Operating System for Proactive Surveillance &amp; Real-Time Edge Intelligence.</p>
            <div className="flex flex-col items-start gap-4 sm:flex-row md:col-span-4 md:flex-col md:items-end">
              <Link href="/contact" className="w-full bg-[#1A1A1A] px-8 py-4 text-center text-xs font-bold uppercase tracking-widest text-white transition-all hover:bg-[#FF6B00] sm:w-auto">Request Eval Unit</Link>
              <Link href="/contact" className="w-full border border-black/30 px-8 py-4 text-center text-xs font-bold uppercase tracking-widest text-[#1A1A1A] transition-all hover:border-black sm:w-auto">Contact AI Lab</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full overflow-hidden bg-[#e9e6df] px-4 py-16 sm:px-8 sm:py-24 md:px-12">
        <div ref={videoStageRef} className="argus-video-stage mx-auto w-full max-w-[1800px]">
          <div className="argus-video-frame rounded-[1.75rem] p-3 sm:rounded-[2.5rem] sm:p-5">
            <div className="overflow-hidden rounded-[1.1rem] border border-black/10 bg-black shadow-[inset_7px_7px_15px_rgba(104,95,84,0.38),inset_-7px_-7px_15px_rgba(255,255,255,0.72)] sm:rounded-[1.8rem]">
              <video className="block min-h-[42vh] w-full scale-[1.12] object-cover sm:min-h-[55vh]" src="/argus_video_1.mp4" autoPlay loop muted playsInline preload="metadata" aria-label="Argus product demonstration" />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-black/10 px-4 py-24 sm:px-8 md:px-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 md:grid-cols-12">
          <div className="font-mono text-xs uppercase tracking-widest text-[#FF6B00] md:col-span-3">// 01 ARCHITECTURE</div>
          <div className="md:col-span-9">
            <h2 className="mb-6 text-3xl font-extrabold leading-tight tracking-tight text-[#1A1A1A] sm:text-5xl">Thousands of Cameras. Millions of Frames. A Single Threat Matrix.</h2>
            <p className="max-w-3xl text-lg font-light leading-relaxed text-black/65">Argus integrates directly into existing IP CCTV networks without replacing legacy camera infrastructure. Operating autonomously at the edge, it transforms passive security streams into zero-latency threat detection vectors.</p>
          </div>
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
    </main>
  );
}
