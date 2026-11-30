'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const GLYPHS = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

function scrambled(text, revealed) {
  let out = '';
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    out += i < revealed || c === ' ' ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
  }
  return out;
}

/*
  Text that decodes from random glyphs, left to right.
  trigger="view"  runs once when it scrolls into view
  trigger="hover" runs every time the pointer enters
  The real text is always in the accessible name, and is what the server
  renders, so crawlers and no-JS visitors read it plainly.
*/
export function ScrambleText({ text, trigger = 'view', duration = 1100, delay = 0, className = '', style }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(text);
  const running = useRef(false);

  const run = () => {
    if (running.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    running.current = true;
    const t0 = performance.now() + delay;
    let raf;
    const step = (now) => {
      const p = Math.max(0, (now - t0) / duration);
      if (p >= 1) {
        setShown(text);
        running.current = false;
        return;
      }
      setShown(scrambled(text, Math.floor(p * text.length)));
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  };

  useEffect(() => {
    if (trigger !== 'view') return;
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        run();
        io.disconnect();
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
    // run is stable enough for a one-shot observer
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger, text]);

  return (
    <span
      ref={ref}
      aria-label={text}
      className={className}
      style={style}
      onPointerEnter={trigger === 'hover' ? run : undefined}
    >
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/* A paragraph whose words light up one by one as it scrolls through the viewport. */
export function ScrollWords({ text, className = '', style }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.4'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className} style={style}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  );
}
