'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import AsciiCanvas from '@/components/careers/AsciiCanvas';
import HeroScene from '@/components/careers/HeroScene';
import { ScrambleText, ScrollWords } from '@/components/careers/TextFx';

/* ═══════════════════════════════════════════════════════════
   CAREERS — dark, editorial, character-driven.
   Thin condensed serif headlines with italic emphasis, images
   rendered as live ASCII, text that decodes as it arrives.
   OneKByte orange is the only accent.
══════════════════════════════════════════════════════════════ */

const CAREERS_EMAIL = 'info@onekbytelabs.com';

const C = {
  bg: '#000000',
  ink: '#EDEBE6',
  muted: 'rgba(237,235,230,0.55)',
  faint: 'rgba(237,235,230,0.32)',
  line: 'rgba(255,255,255,0.12)',
  orange: '#FF6B00',
};
const SERIF = { fontFamily: 'var(--font-careers-serif), Georgia, serif', fontWeight: 400, letterSpacing: '-0.01em' };
const MONO = { fontFamily: "'Geist', ui-monospace, monospace" };

/* ─── Content ────────────────────────────────────────────── */
const MANIFESTO =
  "Most of India's cameras were installed to record, not to understand. We are a small team of engineers turning that footage into decisions — on the device, in real time, on hardware nobody ever budgeted for AI. If you would rather ship to a bank floor than to a leaderboard, and you are the kind of person who notices the one frame that doesn't fit, come build with us. Here is what the work looks like.";

const TAGS = ['/REAL CAMERAS', '/REAL FOOTAGE', '/EDGE, NOT CLOUD', '/ONE HOP TO A FOUNDER', '/SHIP TO THE FIELD'];

const CALLOUTS = [
  { side: 'left', y: 20, tx: 47, ty: 15, text: ['READS THE DATASHEET', 'BEFORE THE FORUM THREAD'] },
  { side: 'right', y: 34, tx: 56, ty: 24, text: ['THINKS IN FRAMES', 'PER SECOND'] },
  { side: 'left', y: 62, tx: 44, ty: 52, text: ['DEBUGS A CAMERA AND A KERNEL', 'IN THE SAME AFTERNOON'] },
  { side: 'right', y: 74, tx: 60, ty: 76, text: ['SHIPS TO THE FIELD,', 'NOT THE LEADERBOARD'] },
];

const STEPS = [
  'Pick a channel below',
  'Send a link to something you built',
  'Talk to a founder about it',
  'Work through a real problem with us',
];

const CHANNELS = [
  {
    ch: 'CH-01',
    title: 'Edge ML Engineer',
    tag: 'Computer vision',
    meta: 'Bengaluru · Full-time',
    pitch:
      'Make detection models run in real time on NVIDIA Jetson hardware, on footage nobody curated — grainy, compressed, shot at night by a camera installed a decade ago.',
    first30: [
      'Profile one of our production models on-device and find where the milliseconds go',
      'Ship an INT8 / FP16 build that holds accuracy on real low-light streams',
      'Add a failure case from the field to the evaluation set — and fix it',
    ],
    stack: ['PyTorch', 'TensorRT', 'ONNX', 'DeepStream', 'Jetson'],
  },
  {
    ch: 'CH-02',
    title: 'Forward Deployed Engineer',
    tag: 'Field + code',
    meta: 'Bengaluru · Travel · Full-time',
    pitch:
      'Be the person who takes a gateway from the box to a live deployment — on a bank floor, a retail store, a campus — and turns what you see there into product.',
    first30: [
      "Run a deployment on a customer's existing CCTV network, start to finish",
      'Debug a camera, a network and a model in the same afternoon',
      'Bring back one insight that changes what we build next',
    ],
    stack: ['Linux', 'RTSP / ONVIF', 'Networking', 'Python', 'Docker'],
  },
  {
    ch: 'CH-03',
    title: 'Full-Stack Engineer',
    tag: 'Dashboards & alerts',
    meta: 'Bengaluru · Full-time',
    pitch:
      'Build the screen a security operator stares at all night. Alerts that arrive in time, and that are worth waking someone up for.',
    first30: [
      'Ship a feature to the anomaly dashboard that an operator actually asked for',
      'Cut the time from detection on the edge to alert on screen',
      "Sit with a customer's control room and watch how they really use it",
    ],
    stack: ['Next.js', 'TypeScript', 'WebSockets', 'Postgres', 'Supabase'],
  },
  {
    ch: 'CH-04',
    title: 'Embedded Systems Engineer',
    tag: 'Video pipelines',
    meta: 'Bengaluru · Full-time',
    pitch:
      'Own the path a frame takes from an analog camera to an inference result: decode, buffer, batch, encrypt, recover when the power cuts out.',
    first30: [
      'Get a new camera stream format decoding cleanly on the gateway',
      'Make the device recover unattended from a network or power failure',
      'Harden one piece of the secure-gateway path',
    ],
    stack: ['C / C++', 'GStreamer', 'Yocto / Linux', 'mTLS', 'CUDA'],
  },
  {
    ch: 'CH-00',
    title: 'Unclassified',
    tag: 'Open application',
    meta: 'Bengaluru · Any discipline',
    unclassified: true,
    pitch:
      'Our models flag what does not fit the pattern. If you do not fit one of the boxes above but you know you belong in this room, tell us what you would build.',
    first30: ['Tell us the problem you would pick', 'Tell us why you, and why now', 'Show us something you have already made'],
    stack: ['Any'],
  },
];

const WORK = [
  {
    tag: '// Argus',
    title: 'The anomaly platform operators watch all night.',
    body: 'Thousands of camera feeds, one threat matrix — real-time detection from the edge to the control room.',
    img: '/anamoly_dashboard.png',
    href: '/portfolio',
  },
  {
    tag: '// Black Box Vision',
    title: 'An edge gateway that makes old cameras think.',
    body: 'Plugs into an existing network, discovers ONVIF streams and runs inference on-device. No footage leaves the building.',
    img: '/new-blackbox.png',
    href: '/research',
  },
  {
    tag: '// Banking',
    title: 'Branch security that flags before it records.',
    body: 'Suspicious behaviour at the entrance, after-hours intrusion, vault access — on the cameras a branch already has.',
    img: '/bank_image.png',
    href: '/solutions/banking',
  },
  {
    tag: '// Education',
    title: 'Campuses that know who walked through the gate.',
    body: 'Attendance from entry cameras, unknown-person alerts, hostel monitoring — on the campus NVR.',
    img: '/collage_image.png',
    href: '/solutions/education',
  },
];

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1] },
};

/* ─── Pieces ─────────────────────────────────────────────── */
function OutlineButton({ href, onClick, children }) {
  const cls =
    'inline-flex items-center justify-center border border-white/80 text-white px-8 py-3.5 text-[17px] hover:bg-white hover:text-black transition-colors duration-300 cursor-pointer';
  if (href) return <a href={href} className={cls}>{children}</a>;
  return <button type="button" onClick={onClick} className={cls}>{children}</button>;
}

function Callouts() {
  return (
    <>
      <svg className="absolute inset-0 w-full h-full pointer-events-none hidden md:block" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {CALLOUTS.map((c, i) => {
          const x0 = c.side === 'left' ? 2 : 98;
          const x1 = c.side === 'left' ? 30 : 70;
          return (
            <motion.polyline
              key={i}
              points={`${x0},${c.y + 8} ${x1},${c.y + 8} ${c.tx},${c.ty}`}
              fill="none"
              stroke="rgba(237,235,230,0.45)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.4 + i * 0.2, ease: 'easeOut' }}
            />
          );
        })}
      </svg>
      {CALLOUTS.map((c, i) => (
        <div key={i}>
          <motion.span
            className="absolute hidden md:block w-9 h-7 border border-white/50 bg-black/40 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${c.tx}%`, top: `${c.ty}%` }}
            initial={{ opacity: 0, scale: 1.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 1.2 + i * 0.2 }}
          >
            <span className="absolute -top-[3px] -left-[3px] w-[5px] h-[5px] bg-white/80" />
            <span className="absolute -bottom-[3px] -right-[3px] w-[5px] h-[5px] bg-white/80" />
          </motion.span>
          <p
            className={`absolute hidden md:block text-[15px] lg:text-[17px] leading-tight text-[#EDEBE6]/80 ${c.side === 'left' ? 'left-[2%] text-left' : 'right-[2%] text-right'}`}
            style={{ top: `${c.y}%`, fontFamily: 'Arial, Helvetica, sans-serif', letterSpacing: '0.01em' }}
          >
            <ScrambleText text={c.text[0]} delay={500 + i * 200} />
            <br />
            <ScrambleText text={c.text[1]} delay={650 + i * 200} />
          </p>
        </div>
      ))}
    </>
  );
}

function ChannelRow({ role, open, onToggle, onApply }) {
  return (
    <div className="border-t" style={{ borderColor: C.line }}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="group w-full flex items-center gap-4 sm:gap-8 py-6 sm:py-7 text-left cursor-pointer"
      >
        <span className={`shrink-0 w-14 text-[12px] tracking-[0.1em] ${role.unclassified ? 'text-white/40' : 'text-[#FF6B00]'}`} style={MONO}>
          {role.ch}
        </span>
        <span className="flex-1 min-w-0">
          <span className="block text-[28px] sm:text-[40px] leading-none text-[#EDEBE6] group-hover:text-white transition-colors" style={SERIF}>
            <ScrambleText text={role.title} trigger="hover" duration={600} />
          </span>
          <span className="block text-[11px] uppercase tracking-[0.14em] mt-2.5" style={{ ...MONO, color: C.faint }}>
            {role.tag} · {role.meta}
          </span>
        </span>
        <span
          className="shrink-0 w-10 h-10 border border-white/25 flex items-center justify-center text-white/80 transition-colors duration-300 group-hover:border-[#FF6B00] group-hover:text-[#FF6B00]"
          aria-hidden="true"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="transition-transform duration-300" style={{ transform: open ? 'rotate(45deg)' : 'none' }}><path d="M12 4v16M4 12h16" /></svg>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-9 sm:pl-[88px] grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              <div>
                <p className="text-[17px] leading-relaxed" style={{ color: C.ink }}>{role.pitch}</p>
                <p className="mt-5 text-[12px] tracking-[0.06em]" style={{ ...MONO, color: C.muted }}>
                  {role.stack.map((s) => `/${s}`).join('  ')}
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#FF6B00]" style={MONO}>
                  {role.unclassified ? 'Tell us' : 'Your first 30 days'}
                </p>
                <ol className="mt-4">
                  {role.first30.map((item, i) => (
                    <li key={i} className="flex gap-4 py-3 border-b text-[15px] leading-relaxed" style={{ borderColor: C.line, color: C.ink }}>
                      <span className="shrink-0 text-white/40" style={MONO}>{i + 1}/</span>
                      {item}
                    </li>
                  ))}
                </ol>
                <div className="mt-7">
                  <OutlineButton onClick={onApply}>Apply for {role.ch}</OutlineButton>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function WorkCarousel() {
  const [[index, dir], setState] = useState([0, 0]);
  const item = WORK[index];
  const go = (d) => setState(([i]) => [(i + d + WORK.length) % WORK.length, d]);

  return (
    <div className="relative">
      <div className="px-12 sm:px-16 min-h-[380px]">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={index}
            custom={dir}
            initial={{ opacity: 0, x: dir * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -40 }}
            transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
            className="grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-8 md:gap-14 items-center"
          >
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/15 bg-[#0d0d0d]">
              <Image src={item.img} alt={item.title} fill sizes="(max-width: 768px) 90vw, 520px" className="object-cover opacity-90" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
            <div>
              <p className="text-[30px] sm:text-[36px] text-[#FF6B00] leading-tight" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>{item.tag}</p>
              <div className="h-px my-5" style={{ background: C.line }} />
              <p className="text-[22px] sm:text-[26px] leading-snug" style={{ color: C.ink, fontFamily: 'Arial, Helvetica, sans-serif' }}>{item.title}</p>
              <p className="text-[15px] leading-relaxed mt-4" style={{ color: C.muted }}>{item.body}</p>
              <Link href={item.href} className="inline-block mt-6 text-[14px] underline underline-offset-4 decoration-white/30 hover:text-[#FF6B00] hover:decoration-[#FF6B00] transition-colors" style={{ color: C.muted }}>
                Know more
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {[-1, 1].map((d) => (
        <button
          key={d}
          type="button"
          onClick={() => go(d)}
          aria-label={d < 0 ? 'Previous' : 'Next'}
          className={`absolute top-1/2 -translate-y-1/2 ${d < 0 ? 'left-0' : 'right-0'} w-10 h-10 flex items-center justify-center text-white/70 hover:text-[#FF6B00] transition-colors cursor-pointer`}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d={d < 0 ? 'M15 4l-8 8 8 8' : 'M9 4l8 8-8 8'} />
          </svg>
        </button>
      ))}

      <div className="flex justify-center gap-2 mt-10">
        {WORK.map((w, i) => (
          <button
            key={w.tag}
            type="button"
            onClick={() => setState([i, i > index ? 1 : -1])}
            aria-label={`Show ${w.tag.replace('// ', '')}`}
            className="h-[3px] transition-all duration-300 cursor-pointer"
            style={{ width: i === index ? 36 : 14, background: i === index ? C.orange : 'rgba(255,255,255,0.25)' }}
          />
        ))}
      </div>
    </div>
  );
}

/* ─── Terminal application ───────────────────────────────── */
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ApplyTerminal({ channel, setChannel }) {
  const [form, setForm] = useState({ name: '', email: '', link: '', anomaly: '' });
  const [log, setLog] = useState([]);
  const [error, setError] = useState('');

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  function submit(e) {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const link = form.link.trim();
    if (name.length < 2) return setError('name: required');
    if (!emailPattern.test(email)) return setError('email: needs a valid address');
    if (!link) return setError('proof_of_work: send us a link to something you built');
    setError('');

    const role = CHANNELS.find((c) => c.ch === channel) ?? CHANNELS[0];
    const subject = `[Careers] ${role.ch} ${role.title} — ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Channel: ${role.ch} · ${role.title}`,
      `Proof of work: ${link}`,
      '',
      'One anomaly about me:',
      form.anomaly.trim() || '—',
    ].join('\n');

    setLog([`› packaging application for ${role.ch} …`, '› routing to founder inbox …', '› opening your mail client — hit send and we will read it.']);
    window.location.href = `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const field =
    'w-full bg-transparent border-0 border-b border-white/15 focus:border-[#FF6B00] outline-none text-white placeholder:text-white/25 py-1.5 text-sm transition-colors';

  return (
    <div className="border border-white/15 rounded-lg overflow-hidden" style={{ background: '#0A0A0A' }}>
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
        <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B00]" />
        <span className="ml-3 text-[11px] text-white/40 tracking-wide" style={MONO}>onekbyte@gateway: ~/careers</span>
      </div>

      <form onSubmit={submit} noValidate className="p-5 sm:p-8 text-[13px] sm:text-sm" style={MONO}>
        <p className="text-white/50">
          <span className="text-[#FF6B00]">onekbyte@gateway</span>:~/careers$ ./apply --to founders
        </p>
        <p className="text-white/35 mt-1 mb-7"># five prompts. no cover letter. no résumé required.</p>

        <div className="space-y-5">
          {[
            { n: 'name', label: 'name', ph: 'Ada Lovelace', ac: 'name' },
            { n: 'email', label: 'email', ph: 'ada@engine.dev', ac: 'email', type: 'email' },
          ].map((f) => (
            <label key={f.n} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
              <span className="shrink-0 sm:w-40 text-[#FF6B00]">{f.label} ›</span>
              <input name={f.n} type={f.type || 'text'} value={form[f.n]} onChange={update} placeholder={f.ph} autoComplete={f.ac} className={field} style={MONO} />
            </label>
          ))}

          <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4">
            <span className="shrink-0 sm:w-40 text-[#FF6B00] sm:pt-1.5">channel ›</span>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Role">
              {CHANNELS.map((c) => {
                const active = channel === c.ch;
                return (
                  <button
                    key={c.ch}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setChannel(c.ch)}
                    className={`px-3 py-1.5 text-[11.5px] border transition-colors cursor-pointer ${
                      active ? 'bg-[#FF6B00] border-[#FF6B00] text-black font-bold' : 'border-white/15 text-white/55 hover:border-[#FF6B00]/60 hover:text-white'
                    }`}
                    style={MONO}
                  >
                    {c.ch} {c.title}
                  </button>
                );
              })}
            </div>
          </div>

          <label className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
            <span className="shrink-0 sm:w-40 text-[#FF6B00]">proof_of_work ›</span>
            <input name="link" value={form.link} onChange={update} placeholder="github.com/you/the-thing-you-built" className={field} style={MONO} />
          </label>

          <label className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4">
            <span className="shrink-0 sm:w-40 text-[#FF6B00] sm:pt-1.5">one_anomaly ›</span>
            <textarea name="anomaly" value={form.anomaly} onChange={update} rows={3} placeholder="the one thing about you that doesn't fit the pattern" className={`${field} resize-none`} style={MONO} />
          </label>
        </div>

        {error && <p className="mt-6 text-[#ff6b6b]" role="alert">error: {error}</p>}

        {log.length > 0 && (
          <div className="mt-6 space-y-1 text-white/70" aria-live="polite">
            {log.map((l, i) => (
              <p key={i} className="careers-log-line" style={{ animationDelay: `${i * 0.35}s` }}>{l}</p>
            ))}
          </div>
        )}

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
          <button type="submit" className="inline-flex items-center justify-center bg-[#FF6B00] text-black font-bold px-6 py-3 hover:bg-[#ff8a33] transition-colors cursor-pointer" style={MONO}>
            ↵ run ./apply
          </button>
          <span className="text-white/35 text-[11.5px]">
            opens your mail client · or write to{' '}
            <a href={`mailto:${CAREERS_EMAIL}`} className="text-white/60 underline decoration-white/20 hover:text-[#FF6B00]">{CAREERS_EMAIL}</a>
          </span>
        </div>
      </form>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   PAGE
══════════════════════════════════════════════════════════════ */
export default function CareersPage() {
  const [openRole, setOpenRole] = useState('CH-01');
  const [channel, setChannel] = useState('CH-01');

  function applyFor(ch) {
    setChannel(ch);
    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <main className="relative z-10 overflow-x-clip selection:bg-[#FF6B00] selection:text-black" style={{ background: C.bg, color: C.ink }}>

      {/* ══════════ HERO ══════════════════════════════════ */}
      <section className="relative h-[100svh] min-h-[720px] max-h-[1000px] overflow-hidden">
        <HeroScene />
        <div className="relative z-[8] text-center px-4 sm:px-6 pt-36 sm:pt-32 max-w-6xl mx-auto pointer-events-none">
          <h1 style={{ ...SERIF, fontSize: 'clamp(42px, 6.3vw, 104px)', lineHeight: 0.98, letterSpacing: '-0.035em' }}>
            <span className="careers-silver">We&rsquo;re Hiring </span>
            <em className="text-white" style={{ fontStyle: 'italic' }}>Edge AI Engineers</em>
            <br />
            <span className="careers-silver">To Make Old Cameras Think</span>
          </h1>
          <div className="mt-8 sm:mt-10 pointer-events-auto">
            <OutlineButton href="#apply">Apply Now</OutlineButton>
          </div>
        </div>
      </section>

      {/* ══════════ MANIFESTO ═════════════════════════════ */}
      <section className="px-4 sm:px-6 pt-24 sm:pt-32 pb-24">
        <div className="max-w-6xl mx-auto">
          <ScrollWords
            text={MANIFESTO}
            className="text-[24px] sm:text-[30px] lg:text-[34px] leading-[1.35]"
            style={{ color: C.ink, letterSpacing: '-0.005em' }}
          />
          <motion.ul {...reveal} className="flex flex-wrap gap-x-6 gap-y-3 mt-14">
            {TAGS.map((t) => (
              <li key={t} className="text-[18px] sm:text-[24px] uppercase" style={{ color: 'rgba(237,235,230,0.8)', letterSpacing: '-0.01em' }}>
                <ScrambleText text={t} trigger="hover" duration={500} />
              </li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* ══════════ SOUND LIKE YOU? ═══════════════════════ */}
      <section className="px-4 sm:px-6 py-20 sm:py-28">
        <div className="relative max-w-6xl mx-auto h-[560px] sm:h-[680px]">
          <AsciiCanvas
            src="/team/aniket-photo-cutout.png"
            mode="full"
            fit="contain"
            cell={6}
            radius={90}
            color="#FF6B00"
            hot="#FFFFFF"
            floor={0.18}
            ariaLabel="A portrait of an engineer rendered in orange ASCII characters"
            className="absolute left-1/2 -translate-x-1/2 top-0 h-full w-[min(92%,440px)]"
          />
          <Callouts />
          <h2
            className="absolute inset-x-0 bottom-[6%] text-center pointer-events-none"
            style={{ ...SERIF, fontSize: 'clamp(64px, 11vw, 150px)', lineHeight: 1, textShadow: '0 4px 40px rgba(0,0,0,0.9)' }}
          >
            <span className="careers-silver">Sound like </span>
            <em className="careers-silver" style={{ fontStyle: 'italic' }}>you?</em>
          </h2>
        </div>
        {/* Callouts as a list on small screens */}
        <ul className="md:hidden max-w-md mx-auto mt-10 space-y-4">
          {CALLOUTS.map((c) => (
            <li key={c.text[0]} className="flex gap-3 text-[14px] leading-snug text-[#EDEBE6]/80 uppercase">
              <span className="text-[#FF6B00]" style={MONO}>□</span>
              {c.text.join(' ')}
            </li>
          ))}
        </ul>
      </section>

      {/* ══════════ PROCESS ═══════════════════════════════ */}
      <section className="px-4 sm:px-6 py-20 sm:py-28">
        <div className="max-w-6xl mx-auto">
          <motion.div {...reveal} className="text-center">
            <h2 style={{ ...SERIF, fontSize: 'clamp(42px, 6vw, 84px)', lineHeight: 1.02 }}>
              <span className="careers-silver">No cover letters.</span>
              <br />
              <em className="careers-silver" style={{ fontStyle: 'italic' }}>Show us what you&rsquo;ve built.</em>
            </h2>
            <p className="mt-4 text-[17px]" style={{ color: C.ink }}>Four steps. A founder at every one of them.</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-center mt-16">
            <div>
              <ol>
                {STEPS.map((s, i) => (
                  <motion.li
                    key={s}
                    {...reveal}
                    transition={{ ...reveal.transition, delay: i * 0.1 }}
                    className="flex gap-3 py-5 border-b text-[20px] sm:text-[24px]"
                    style={{ borderColor: C.line, color: C.ink }}
                  >
                    <span className="text-white/45">{i + 1}/</span>
                    {s}
                  </motion.li>
                ))}
              </ol>
              <div className="mt-10">
                <OutlineButton href="#apply">Apply Now</OutlineButton>
              </div>
            </div>

            <div className="relative">
              <AsciiCanvas
                src="/new-blackbox.png"
                mode="full"
                fit="cover"
                cell={6}
                radius={100}
                color="#D9D6CF"
                hot="#FF6B00"
                floor={0}
                ariaLabel="The Black Box Vision edge gateway rendered in ASCII characters"
                className="w-full aspect-[4/3]"
              />
              <p className="mt-4 text-[11px] uppercase tracking-[0.14em]" style={{ ...MONO, color: C.faint }}>
                Black Box Vision · edge gateway · rendered one byte at a time
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ OPEN CHANNELS ═════════════════════════ */}
      <section id="channels" className="px-4 sm:px-6 py-20 sm:py-28 scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <motion.div {...reveal} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <h2 style={{ ...SERIF, fontSize: 'clamp(46px, 6.4vw, 92px)', lineHeight: 1 }}>
              <span className="careers-silver">Open </span>
              <em className="careers-silver" style={{ fontStyle: 'italic' }}>channels.</em>
            </h2>
            <p className="max-w-sm text-[15px] leading-relaxed" style={{ color: C.muted }}>
              Each role is described by what you would ship in your first month — not by a list of requirements.
            </p>
          </motion.div>

          <motion.div {...reveal} className="border-b" style={{ borderColor: C.line }}>
            {CHANNELS.map((role) => (
              <ChannelRow
                key={role.ch}
                role={role}
                open={openRole === role.ch}
                onToggle={() => setOpenRole(openRole === role.ch ? null : role.ch)}
                onApply={() => applyFor(role.ch)}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════ THE WORK ══════════════════════════════ */}
      <section className="px-4 sm:px-6 py-20 sm:py-28">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center mb-14 sm:mb-16" style={{ ...SERIF, fontSize: 'clamp(36px, 5.2vw, 72px)', lineHeight: 1.05 }}>
            <ScrambleText text="Every camera we touch gets smarter." className="careers-silver" />
            <br />
            <em style={{ fontStyle: 'italic' }}>
              <ScrambleText text="Most of India's haven't been touched yet." delay={300} className="careers-silver" />
            </em>
          </h2>
          <WorkCarousel />
        </div>
      </section>

      {/* ══════════ APPLY ═════════════════════════════════ */}
      <section id="apply" className="px-4 sm:px-6 py-20 sm:py-28 scroll-mt-24">
        <div className="max-w-4xl mx-auto">
          <motion.div {...reveal} className="text-center mb-12">
            <h2 style={{ ...SERIF, fontSize: 'clamp(46px, 6.4vw, 92px)', lineHeight: 1 }}>
              <span className="careers-silver">Send us your </span>
              <em className="careers-silver" style={{ fontStyle: 'italic' }}>stream.</em>
            </h2>
            <p className="mt-4 text-[16px]" style={{ color: C.muted }}>
              Two minutes. It lands directly in a founder&rsquo;s inbox.
            </p>
          </motion.div>
          <motion.div {...reveal}>
            <ApplyTerminal channel={channel} setChannel={setChannel} />
          </motion.div>
        </div>
      </section>

      {/* ══════════ CLOSING ═══════════════════════════════ */}
      <section className="px-4 sm:px-6 pt-16 pb-24">
        <div className="max-w-6xl mx-auto">
          <motion.div {...reveal} className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 pb-14 border-b" style={{ borderColor: C.line }}>
            <h2 style={{ ...SERIF, fontSize: 'clamp(40px, 5.4vw, 76px)', lineHeight: 1 }}>
              <span className="careers-silver">Not looking for a </span>
              <em className="careers-silver" style={{ fontStyle: 'italic' }}>role?</em>
            </h2>
            <div className="flex flex-col gap-3 text-[18px]">
              <Link href="/team" className="hover:text-[#FF6B00] transition-colors" style={{ color: C.ink }}>Meet the team →</Link>
              <Link href="/contact" className="hover:text-[#FF6B00] transition-colors" style={{ color: C.ink }}>Deploy or partner with us →</Link>
            </div>
          </motion.div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 pt-14">
            <p className="text-[48px] sm:text-[72px] leading-[0.95] cursor-default" style={{ color: 'rgba(237,235,230,0.55)', letterSpacing: '-0.02em' }}>
              <ScrambleText text="OneKByte" trigger="hover" duration={700} />
              <br />
              <ScrambleText text="/careers" trigger="hover" duration={700} />
            </p>
            <p className="text-[18px] leading-snug md:text-right" style={{ color: C.muted }}>
              Every application<br />is read by a founder.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
