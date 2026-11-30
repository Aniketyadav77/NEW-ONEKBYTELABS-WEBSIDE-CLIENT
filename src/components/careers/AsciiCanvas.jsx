'use client';

import { useEffect, useRef } from 'react';

/*
  Renders an image as live ASCII on a canvas.

  mode="full"    the whole image is characters. Glyphs decode in when the
                 canvas first scrolls into view, a few flicker at random,
                 and the ones near the pointer heat up and scramble.
  mode="reveal"  the photo is drawn as-is; characters only appear inside
                 drifting rectangular "scan patches" and around the pointer,
                 as if the model were reading the frame.

  Transparent pixels (cutout PNGs) are skipped, so a cutout renders as a
  silhouette of characters on black.
*/

const RAMP = " .'`^\",:;Il!i~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$";
const NOISE = 'abcdefghijklmnopqrstuvwxyz0123456789#%&@$*+=-:./\\|<>';
const FRAME_MS = 45;

function rnd(n) {
  return Math.floor(Math.random() * n);
}

export default function AsciiCanvas({
  src,
  mode = 'full',
  fit = 'contain',
  cell = 8,
  color = '#FF6B00',
  hot = '#FFFFFF',
  radius = 110,
  patches = 6,
  floor = 0.12,
  ariaLabel,
  className = '',
  style,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const cw = cell;
    const ch = Math.round(cell * 1.6);
    let W = 0, H = 0, dpr = 1, cols = 0, rows = 0;
    let lum = null, alpha = null, seed = null;
    let photo = null;
    let pointer = null;
    let patchList = [];
    let raf = 0, last = 0, start = 0, visible = false, lastSpawn = 0;

    const img = new Image();
    img.decoding = 'async';
    img.src = src;

    function layout() {
      const r = wrap.getBoundingClientRect();
      W = r.width; H = r.height;
      if (!W || !H || !img.naturalWidth) return;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      cols = Math.max(1, Math.floor(W / cw));
      rows = Math.max(1, Math.floor(H / ch));

      // Image rect inside the box (cover or contain)
      const ir = img.naturalWidth / img.naturalHeight;
      const br = W / H;
      let dw, dh;
      if ((fit === 'cover') === (ir > br)) { dh = H; dw = H * ir; } else { dw = W; dh = W / ir; }
      const dx = (W - dw) / 2, dy = (H - dh) / 2;

      // Sample one pixel per cell
      const s = document.createElement('canvas');
      s.width = cols; s.height = rows;
      const sc = s.getContext('2d', { willReadFrequently: true });
      sc.drawImage(img, dx / cw, dy / ch, dw / cw, dh / ch);
      const d = sc.getImageData(0, 0, cols, rows).data;

      const n = cols * rows;
      lum = new Float32Array(n);
      alpha = new Float32Array(n);
      seed = new Float32Array(n);
      let lo = 1, hi = 0;
      for (let i = 0; i < n; i++) {
        const l = (0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]) / 255;
        lum[i] = l;
        alpha[i] = d[i * 4 + 3] / 255;
        seed[i] = Math.random();
        if (alpha[i] > 0.5) { lo = Math.min(lo, l); hi = Math.max(hi, l); }
      }
      // Stretch contrast so every image uses the full character ramp
      const span = Math.max(0.05, hi - lo);
      for (let i = 0; i < n; i++) lum[i] = Math.min(1, Math.max(0, (lum[i] - lo) / span));

      if (mode === 'reveal') {
        photo = document.createElement('canvas');
        photo.width = canvas.width; photo.height = canvas.height;
        const pc = photo.getContext('2d');
        pc.filter = 'brightness(0.82) contrast(1.08)';
        pc.drawImage(img, dx * dpr, dy * dpr, dw * dpr, dh * dpr);
      }
      draw(performance.now());
    }

    function spawnPatch(now) {
      const w = 5 + rnd(9), h = 2 + rnd(4);
      patchList.push({
        c: rnd(Math.max(1, cols - w)), r: rnd(Math.max(1, rows - h)), w, h,
        born: now, life: 1400 + Math.random() * 1800,
      });
    }

    function inPatch(c, r, now) {
      for (const p of patchList) {
        if (c >= p.c && c < p.c + p.w && r >= p.r && r < p.r + p.h && now - p.born < p.life) return true;
      }
      return false;
    }

    function draw(now) {
      if (!lum) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const t = reduce ? 1.2 : Math.min(1.2, (now - start) / 1300);
      const animate = !reduce;

      if (mode === 'reveal' && photo) ctx.drawImage(photo, 0, 0, W, H);

      ctx.font = `${Math.round(ch * 0.9)}px ui-monospace, "Geist Mono", Menlo, Consolas, monospace`;
      ctx.textBaseline = 'top';

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          if (alpha[i] < 0.35) continue;

          let heat = 0;
          if (pointer) {
            const dist = Math.hypot(c * cw + cw / 2 - pointer.x, r * ch + ch / 2 - pointer.y);
            if (dist < radius) heat = 1 - dist / radius;
          }

          if (mode === 'reveal') {
            if (heat <= 0 && !inPatch(c, r, now)) continue;
            ctx.fillStyle = '#000';
            ctx.fillRect(c * cw, r * ch, cw, ch);
          } else if (seed[i] > t) {
            continue; // not decoded yet
          }

          const L = floor + (1 - floor) * lum[i];
          let glyph = RAMP[Math.min(RAMP.length - 1, Math.floor(L * (RAMP.length - 1)))];
          const settling = seed[i] > t - 0.2;
          if (animate && (settling || (heat > 0.25 && Math.random() < 0.55) || Math.random() < 0.012)) {
            glyph = NOISE[rnd(NOISE.length)];
          }
          if (glyph === ' ') continue;
          ctx.globalAlpha = heat > 0.3 ? 1 : 0.35 + 0.65 * L;
          ctx.fillStyle = heat > 0.3 ? hot : color;
          ctx.fillText(glyph, c * cw, r * ch);
        }
      }
      ctx.globalAlpha = 1;

      // Solid accent square on the corner of each live patch
      if (mode === 'reveal') {
        ctx.fillStyle = color;
        for (const p of patchList) {
          const age = (now - p.born) / p.life;
          if (age > 0.15 && age < 0.85) {
            const s = cw * 2.6;
            ctx.globalAlpha = 0.9;
            ctx.fillRect((p.c + p.w) * cw - s * 0.4, p.r * ch - s * 0.6, s, s);
          }
        }
        ctx.globalAlpha = 1;
      }
    }

    function loop(now) {
      raf = requestAnimationFrame(loop);
      if (now - last < FRAME_MS) return;
      last = now;
      if (mode === 'reveal') {
        patchList = patchList.filter((p) => now - p.born < p.life);
        if (patchList.length < patches && now - lastSpawn > 260) { spawnPatch(now); lastSpawn = now; }
      }
      draw(now);
    }

    function play() {
      if (reduce || raf) return;
      raf = requestAnimationFrame(loop);
    }
    function pause() {
      cancelAnimationFrame(raf);
      raf = 0;
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        if (!start) start = performance.now();
        play();
      } else pause();
    }, { threshold: 0.05 });

    const ro = new ResizeObserver(() => layout());

    function onMove(e) {
      const r = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
      if (reduce) draw(performance.now());
    }
    function onLeave() {
      pointer = null;
      if (reduce) draw(performance.now());
    }

    img.onload = () => {
      layout();
      ro.observe(wrap);
      io.observe(wrap);
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

    return () => {
      pause();
      io.disconnect();
      ro.disconnect();
      img.onload = null;
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, [src, mode, fit, cell, color, hot, radius, patches, floor]);

  return (
    <div ref={wrapRef} className={`relative ${className}`} style={style}>
      <canvas ref={canvasRef} role="img" aria-label={ariaLabel} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
