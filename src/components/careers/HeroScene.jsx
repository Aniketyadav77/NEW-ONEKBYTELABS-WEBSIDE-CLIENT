'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import AsciiCanvas from './AsciiCanvas';

/*
  Careers hero scene: the team standing behind a desk on a dark field of
  faint characters, with orange glyph blocks and loose ASCII scraps
  floating around them. Every person is an AsciiCanvas in "reveal" mode,
  so patches of them read as characters and they dissolve under the cursor.
*/

// Sized by width (w, % of the stage) so the line-up keeps its spacing at any
// screen size; m* values are the phone layout, where only three people show.
const PEOPLE = [
  { src: '/team/kag-image-cutout.png', ratio: 289 / 399, left: 3, w: 15, hideSm: true },
  { src: '/team/aditya-photo-cutout.png', ratio: 329 / 377, left: 18, w: 17, mLeft: -6, mW: 36 },
  { src: '/team/aniket-photo-cutout.png', ratio: 346 / 494, left: 38, w: 24, mLeft: 27, mW: 46, front: true },
  { src: '/team/sharad-image-cutout.png', ratio: 251 / 329, left: 62, w: 17, mLeft: 70, mW: 36 },
  { src: '/team/adityaraj-photo-cutout.png', ratio: 219 / 329, left: 81, w: 14, hideSm: true },
];

const BLOCKS = [
  { left: '58%', top: '24%', w: 132, h: 132, lines: 10 },
  { left: '31%', top: '46%', w: 84, h: 84, lines: 6 },
  { left: '4%', top: '70%', w: 62, h: 62, lines: 5, hideSm: true },
];

const SCRAPS = [
  { left: '9%', bottom: '4%', lines: ['xp-  .', 'cedqx.', '.L@B-', "'tlcsYOmw,", '|+ixbJ0w,', '-!jeYZ#l', '.,vpmMq`'] },
  { left: '41%', bottom: '2%', lines: ['~XJz.  rtsp://cam-07', '.fonv@QmQmr|JZCJCpeYk.', '  lknr!.  int8 ok'] },
  { left: '88%', bottom: '12%', lines: ['~', ')', '.-]', '(*)'], hideSm: true },
];

const GLYPHS = 'abcdefghijklmnopqrstuvwxyz0123456789|!;:=+-~^*#@$%&()[]{}<>,.`\'';

function glyphLine(n) {
  let s = '';
  for (let i = 0; i < n; i++) s += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
  return s;
}

/* Faint character field behind everything, brighter toward the middle. */
function CharField() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cw = 9, ch = 14;
    let W = 0, H = 0, cols = 0, rows = 0, dpr = 1, timer = 0, weight = null;

    const cell = (c, r) => {
      const w = weight[r * cols + c];
      ctx.clearRect(c * cw, r * ch, cw, ch);
      if (Math.random() > w) return;
      ctx.globalAlpha = 0.08 + w * 0.32;
      ctx.fillText(Math.random() < 0.75 ? '.' : GLYPHS[Math.floor(Math.random() * GLYPHS.length)], c * cw, r * ch);
    };

    const paint = () => {
      const r = canvas.getBoundingClientRect();
      W = r.width; H = r.height;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = '11px ui-monospace, Menlo, monospace';
      ctx.textBaseline = 'top';
      ctx.fillStyle = '#C9C6BF';
      cols = Math.ceil(W / cw); rows = Math.ceil(H / ch);
      weight = new Float32Array(cols * rows);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const dx = (x / cols - 0.5) * 1.6, dy = (y / rows - 0.62) * 1.8;
          weight[y * cols + x] = Math.max(0, 0.85 - Math.sqrt(dx * dx + dy * dy)) * (0.6 + Math.random() * 0.4);
          cell(x, y);
        }
      }
    };

    paint();
    const ro = new ResizeObserver(paint);
    ro.observe(canvas);
    if (!reduce) {
      timer = setInterval(() => {
        for (let i = 0; i < 70; i++) cell(Math.floor(Math.random() * cols), Math.floor(Math.random() * rows));
      }, 90);
    }
    return () => { ro.disconnect(); clearInterval(timer); };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 w-full h-full" />;
}

/* An orange block full of glyphs that keep changing. */
function GlyphBlock({ w, h, lines, delay }) {
  const [rows, setRows] = useState(() => Array.from({ length: lines }, () => ''.padEnd(16, '.')));

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const tick = () => setRows(Array.from({ length: lines }, () => glyphLine(16)));
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 140);
    return () => { clearTimeout(first); clearInterval(id); };
  }, [lines]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay, ease: [0.2, 0.8, 0.2, 1] }}
      className="bg-[#FF6B00] overflow-hidden"
      style={{ width: w, height: h }}
    >
      <pre className="text-[10.5px] leading-[1.22] text-black/85 m-0 p-1.5 whitespace-pre" style={{ fontFamily: 'ui-monospace, Menlo, monospace' }}>
        {rows.join('\n')}
      </pre>
    </motion.div>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <CharField />

      {/* The team, standing behind the desk */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full sm:w-[max(100%,min(1600px,160svh))] h-[64%] sm:h-[68%]">
        {PEOPLE.map((p, i) => (
          <motion.div
            key={p.src}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 + i * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
            className={`absolute bottom-[4%] left-[var(--ml)] sm:left-[var(--dl)] w-[var(--mw)] sm:w-[var(--dw)] ${p.hideSm ? 'hidden sm:block' : ''}`}
            style={{
              '--dl': `${p.left}%`,
              '--ml': `${p.mLeft ?? p.left}%`,
              '--dw': `${p.w}%`,
              '--mw': `${p.mW ?? p.w}%`,
              aspectRatio: `${p.ratio}`,
              zIndex: p.front ? 3 : 2,
            }}
          >
            <AsciiCanvas
              src={p.src}
              mode="reveal"
              fit="contain"
              cell={7}
              radius={70}
              patches={2}
              color="#FF6B00"
              ariaLabel="A OneKByte Labs engineer"
              className="w-full h-full cursor-crosshair"
            />
          </motion.div>
        ))}

        {/* Desk edge in front of them */}
        <div
          className="absolute inset-x-0 bottom-0 h-[13%] z-[4]"
          style={{
            background: 'linear-gradient(180deg, #2a2a2a 0%, #141414 18%, #0a0a0a 100%)',
            boxShadow: '0 -1px 0 rgba(255,255,255,0.10), 0 -30px 60px rgba(0,0,0,0.6)',
          }}
        />

        {/* Glyph blocks */}
        {BLOCKS.map((b, i) => (
          <div key={i} className={`absolute z-[5] ${b.hideSm ? 'hidden sm:block' : ''}`} style={{ left: b.left, top: b.top }}>
            <GlyphBlock w={b.w} h={b.h} lines={b.lines} delay={1 + i * 0.25} />
          </div>
        ))}

        {/* Loose ASCII scraps */}
        {SCRAPS.map((s, i) => (
          <motion.pre
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.4 + i * 0.2 }}
            aria-hidden="true"
            className={`absolute z-[6] m-0 text-[10px] sm:text-[12px] leading-[1.25] text-white/85 whitespace-pre ${s.hideSm ? 'hidden sm:block' : ''}`}
            style={{ left: s.left, bottom: s.bottom, fontFamily: 'ui-monospace, Menlo, monospace' }}
          >
            {s.lines.join('\n')}
          </motion.pre>
        ))}
      </div>

      {/* Fade the scene into the page */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 z-[7] bg-gradient-to-t from-black to-transparent" />
    </div>
  );
}
