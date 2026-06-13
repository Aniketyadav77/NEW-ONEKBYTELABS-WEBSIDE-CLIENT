import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: 'About OneKByte Labs',
  description:
    'Meet the team behind OneKByte Labs — building enterprise-grade AI-powered CCTV surveillance systems and edge AI video analytics to make every existing security camera intelligent, without cloud dependency.',
  openGraph: {
    title: 'About OneKByte Labs — AI Surveillance Pioneers',
    description:
      'OneKByte Labs engineers AI-powered CCTV security and edge AI video analytics for businesses across India and beyond.',
    images: [{ url: '/logo.png', alt: 'OneKByte Labs team — AI surveillance engineers' }],
  },
};

export default function AboutPage() {
  return (
    <>
      <main className="relative z-10 pt-24 pb-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">

          {/* ── Page Header ─────────────────────────────── */}
          <div className="text-center mb-20 fade-up">
            <div className="status-chip mx-auto mb-6 w-fit">
              <span className="label-caps text-[#FF6B00]">Our Story</span>
            </div>
            <h1
              className="font-extrabold text-[#1A1A1A] mb-6 tracking-tight"
              style={{ fontSize: 'clamp(36px, 5vw, 60px)', lineHeight: '1.08' }}
            >
              We are building the Brains<br />
              <span className="text-[#FF6B00]">behind your CCTV camera feed</span>
            </h1>
            <p className="text-lg text-[#5a4136] max-w-2xl mx-auto leading-relaxed">
              OneKByte Labs is a precision hardware company engineering the next generation of
              edge AI compute devices. We believe intelligence should live at the source of data —
              not in a distant cloud.
            </p>
          </div>

          {/* ══════════════════════════════════════════════════════
              BLOCK 1: THE CRISIS SPLIT TERMINAL
          ══════════════════════════════════════════════════════ */}
          <section className="mb-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

              {/* Left Column — Problem Text */}
              <div className="flex flex-col justify-center gap-6">
                <h2 className="text-4xl font-bold tracking-tight text-[#0B0F19] leading-tight">
                  India is being watched.<br />
                  <span className="text-[#FF6B00]">Nobody is paying attention.</span>
                </h2>
                <p className="text-base text-[#525866] leading-relaxed">
                  With over 20 million surveillance points across the country, we've created a massive
                  data lake that goes mostly ignored. Human attention spans drop significantly after
                  just 20 minutes of monitoring.
                </p>
                <p className="text-base text-[#525866] leading-relaxed">
                  Standard security today is reactive. We wait for something to happen, then scrub
                  through hours of footage to find out why. It's not protection; it's a historical
                  record of failure.
                </p>
              </div>

              {/* Right Column — Visual Frames */}
              <div className="flex flex-col gap-4">

                {/* Card 1 — Traditional Surveillance Chassis */}
                <div className="bg-[#FAF5F5] border border-[#F5E6E6] rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs text-[#525866] tracking-widest uppercase">Traditional Surveillance</span>
                    <span className="flex items-center gap-1.5 font-mono text-xs text-red-500 font-bold">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                      </span>
                      REC
                    </span>
                  </div>
                  {/* 2×2 Camera Feed Grid */}
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {[
                      '/architecture/cctv_street.png',
                      '/architecture/cctv_warehouse.png',
                      '/architecture/cctv_crowd.png',
                      '/architecture/cctv_hallway.png'
                    ].map((src, i) => (
                      <div key={i} className="bg-[#E8E0E0] rounded-lg aspect-video flex items-center justify-center overflow-hidden relative">
                        <Image src={src} alt={`CCTV Feed ${i+1}`} fill sizes="(max-width: 768px) 50vw, 33vw" className="object-cover opacity-70 grayscale" />
                      </div>
                    ))}
                  </div>
                  <p className="font-mono text-[10px] text-red-400 tracking-[0.15em] uppercase text-center">
                    4 Passive Feeds · Dormant
                  </p>
                </div>

                {/* Card 2 — Knowledge Gap Timeline */}
                <div className="bg-white border border-[#F2F0EA] shadow-[0px_12px_32px_rgba(0,0,0,0.03)] rounded-2xl p-5">
                  <span className="font-mono text-[10px] text-[#525866] tracking-widest uppercase">Response Delay Analysis</span>
                  <div className="mt-4 flex items-center gap-2">
                    <div className="flex flex-col items-center gap-1 shrink-0">
                      <div className="w-2 h-2 rounded-full bg-[#0B0F19]"></div>
                      <span className="font-mono text-[9px] text-[#525866] text-center leading-tight">Incident<br/>Occurs</span>
                    </div>
                    <div className="flex-1 relative flex items-center">
                      <div className="h-[3px] w-full bg-[#FF6B00] rounded-full shadow-[0_0_12px_rgba(255,107,0,0.4)]"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="bg-white px-2 font-mono text-[9px] font-bold text-[#FF6B00] whitespace-nowrap">4 Hours Elapsed</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-center gap-1 shrink-0">
                      <div className="w-2 h-2 rounded-full bg-[#FF6B00]"></div>
                      <span className="font-mono text-[9px] text-[#525866] text-center leading-tight">First<br/>Review</span>
                    </div>
                  </div>
                  <p className="mt-4 text-[11px] text-[#525866] italic leading-relaxed">
                    "Critical time lost in manual footage retrieval and human fatigue."
                  </p>
                </div>

              </div>
            </div>
          </section>


          {/* ══════════════════════════════════════════════════════
              BLOCK 2: NEUMORPHIC EDGE GATEWAY CARD
          ══════════════════════════════════════════════════════ */}
          <section className="mb-24">
            <div className="mb-14 max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-[#0B0F19] tracking-tight leading-tight">
                Edge intelligence. Your cameras.<br />
                No replacements.
              </h2>
            </div>

            {/* Neumorphic Card */}
            <div className="relative bg-[#FAFAFA] rounded-3xl p-5 sm:p-8 md:p-12 shadow-[8px_8px_16px_#e1e1e1,-8px_-8px_16px_#ffffff] border border-[#F2F0EA] overflow-hidden">
              {/* Left Orange Accent Line */}
              <div className="absolute top-8 left-0 bottom-8 w-[6px] bg-[#FF6B00] rounded-r-lg shadow-[0_0_12px_rgba(255,107,0,0.4)]"></div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center pl-4">
                {/* Content Side */}
                <div>
                  <h3 className="text-2xl font-bold text-[#0B0F19] mb-4">OneKByte Edge Gateway</h3>
                  <p className="text-sm text-[#525866] leading-relaxed mb-8">
                    We don't sell cameras. We sell intelligence. Our compact NVIDIA-powered edge devices plug into your local network, auto-discover existing ONVIF streams, and begin analyzing footage in real-time.
                  </p>

                  <div className="flex flex-col gap-6">
                    {/* Item 1 */}
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 w-10 h-10 rounded-xl bg-[#FFF7F0] flex items-center justify-center border border-[#FFE4CC]">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[#0B0F19]">Works with what you have</h4>
                        <p className="text-xs text-[#525866] mt-1">No proprietary formats. Universal compatibility.</p>
                      </div>
                    </div>
                    {/* Item 2 */}
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 w-10 h-10 rounded-xl bg-[#FFF7F0] flex items-center justify-center border border-[#FFE4CC]">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[#0B0F19]">Runs at the edge</h4>
                        <p className="text-xs text-[#525866] mt-1">Zero footage leaves your facility. Private by design.</p>
                      </div>
                    </div>
                    {/* Item 3 */}
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 w-10 h-10 rounded-xl bg-[#FFF7F0] flex items-center justify-center border border-[#FFE4CC]">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[#0B0F19]">Deployed in one day</h4>
                        <p className="text-xs text-[#525866] mt-1">From unboxing to live monitoring in hours, not weeks.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Image Side */}
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
                  <Image src="/Image_black_box.png" alt="OneKByte Edge Gateway" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                </div>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════════════
              BLOCK 3: OUR STORY (ENGINEERED IN THE HEART OF INDIA)
          ══════════════════════════════════════════════════════ */}
          <section className="mb-24">
            <div className="relative bg-[#FAFAFA] rounded-3xl p-5 sm:p-8 md:p-12 shadow-[8px_8px_16px_#e1e1e1,-8px_-8px_16px_#ffffff] border border-[#F2F0EA] overflow-hidden">
              {/* Light Grid Overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>
              
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
              
              {/* Left Column — Content & Stats (7 cols) */}
              <div className="lg:col-span-7 flex flex-col gap-8">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6B00] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF6B00]"></span>
                    </span>
                    <span className="font-mono text-xs text-[#FF6B00] tracking-widest uppercase font-bold">
                      Our Story
                    </span>
                  </div>
                  
                  <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#0B0F19] leading-tight mb-6">
                    Engineered in the<br />
                    <span className="text-[#FF6B00]">Heart of India</span>
                  </h2>
                  
                  <div className="space-y-4 text-base text-[#525866] leading-relaxed">
                    <p>
                      OneKByte Labs was founded in 2025 by a team of engineers from IIT Roorkee and MITS Gwalior.
                    </p>
                    <p>
                      We noticed that while millions were being spent on high-resolution cameras, the software running them hadn't changed in two decades. We chose to bootstrap our way to a working prototype, prioritizing technical performance over venture hype.
                    </p>
                  </div>
                </div>

              </div>

              {/* Right Column — Dossier Terminal Card (5 cols) -> Now an iMac Monitor */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end items-center">
                <div className="relative w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[420px] flex flex-col items-center">
                  
                  {/* iMac Body */}
                  <div className="w-full transform-gpu flex flex-col" style={{ borderRadius: '16px', boxShadow: '0 24px 48px rgba(100,110,120,0.18), 0 8px 16px rgba(100,110,120,0.08), 0 0 0 1px rgba(180,185,190,0.40), 0 1px 0 rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                    {/* Bezel */}
                    <div className="w-full flex flex-col" style={{ background: 'linear-gradient(180deg, #F3F3F5 0%, #D2D2D6 100%)', padding: '10px 14px 14px 14px' }}>
                      {/* Camera Dot */}
                      <div className="flex justify-center items-center" style={{ height: '12px', marginBottom: '8px' }}>
                        <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'radial-gradient(circle at 35% 35%, #555555 0%, #222222 100%)', boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.2)', position: 'relative' }}>
                          <div style={{ position: 'absolute', top: '0.5px', left: '0.5px', width: '1px', height: '1px', borderRadius: '50%', background: 'rgba(255,255,255,0.6)' }} />
                        </div>
                      </div>
                      
                      {/* Screen content (Black card content goes here) */}
                      <div className="relative w-full overflow-hidden transform-gpu flex flex-col" style={{ borderRadius: '4px', background: '#0B0F19', boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.4)', padding: '16px 20px', minHeight: '220px' }}>
                        {/* Futuristic Grid Overlay */}
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-60"></div>
                        
                        {/* Header bar / Window UI */}
                        <div className="flex items-center justify-between pb-3 border-b border-white/[0.08] relative z-10">
                          <div className="flex items-center gap-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] opacity-80"></div>
                            <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] opacity-80"></div>
                            <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F] opacity-80"></div>
                            <span className="font-mono text-[9px] text-white/40 tracking-wider ml-2 uppercase hidden sm:inline-block">
                              dossier.json
                            </span>
                          </div>
                          <div className="font-mono text-[9px] text-[#FF6B00] tracking-widest font-bold bg-[#FF6B00]/10 border border-[#FF6B00]/20 px-1.5 py-[1px] rounded uppercase">
                            SEC_AUTH: 200
                          </div>
                        </div>
 
                        {/* Body Info */}
                        <div className="mt-8 relative z-10 flex flex-col gap-3">
                          <h3 className="font-mono text-[10px] text-[#FF6B00] tracking-widest uppercase font-bold">
                            The Lab Collective
                          </h3>
                          
                          <div className="relative pl-5">
                            {/* Big Quotation Mark Graphic */}
                            <span className="absolute -top-3 left-0 text-5xl font-serif text-[#FF6B00]/20 select-none leading-none">“</span>
                            <p className="font-mono text-xs md:text-sm text-white/80 leading-relaxed relative z-10">
                              We are not a security company. We are a Computer Vision laboratory building the infrastructure for the next billion cameras.
                            </p>
                          </div>
                        </div>
 
 
                      </div>
                    </div>
 
                    {/* iMac Chin */}
                    <div className="w-full flex justify-center items-center" style={{ height: '46px', background: 'linear-gradient(180deg, #F3F3F5 0%, #D2D2D6 100%)', borderTop: '1px solid rgba(0,0,0,0.04)' }}>
                      {/* Apple Logo SVG */}
                      <svg width="18" height="22" viewBox="0 0 170 200" xmlns="http://www.w3.org/2000/svg" style={{ filter: 'drop-shadow(0px 1px 1px rgba(255,255,255,0.6))' }}>
                        <path fill="rgba(0,0,0,0.15)" d="M118.5 76.4c-.1-17.6 14.4-26 15-26.4-8.2-12-20.9-13.6-25.5-13.8-10.9-1.1-21.2 6.4-26.7 6.4-5.6 0-14.1-6.1-23.1-6-11.8.1-22.7 6.9-28.8 17.5-12.4 21.4-3.2 53.1 8.9 70.6 5.9 8.5 12.8 17.9 22 17.6 8.8-.4 12.3-5.7 22.9-5.7 10.7 0 13.8 5.7 22.9 5.5 9.4-.2 15.5-8.5 21.3-17 6.7-9.8 9.4-19.2 9.6-19.7-.2-.1-18.4-7-18.5-29zm-16.7-33.1c4.6-5.6 7.7-13.4 6.9-21.2-6.7.3-15.1 4.5-19.9 10.1-4.2 4.9-7.9 12.9-6.9 20.6 7.6.6 15.3-3.9 19.9-9.5z"/>
                      </svg>
                    </div>
                  </div>
 
                  {/* iMac Stand */}
                  <div className="flex flex-col items-center transform-gpu">
                    <div style={{ width: '90px', height: '6px', background: 'linear-gradient(180deg, #D2D2D6 0%, #B5B5B9 100%)', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)' }} />
                    <div style={{ width: '90px', height: '54px', background: 'linear-gradient(90deg, #C2C2C6 0%, #F3F3F5 30%, #D2D2D6 70%, #A9A9AE 100%)', boxShadow: '2px 0 6px rgba(100,110,120,0.10), -2px 0 6px rgba(255,255,255,0.4)' }} />
                    <div style={{ width: '100px', height: '8px', background: 'linear-gradient(180deg, #D2D2D6 0%, #B5B5B9 100%)', borderRadius: '2px', boxShadow: '0 6px 16px rgba(100,110,120,0.15), 0 2px 4px rgba(100,110,120,0.10), inset 0 1px 0 rgba(255,255,255,0.4)' }} />
                    <div style={{ width: '110px', height: '5px', marginTop: '2px', background: 'radial-gradient(ellipse at center, rgba(100,110,120,0.12) 0%, transparent 75%)', borderRadius: '50%' }} />
                  </div>
                  
                </div>
              </div>

              </div>
            </div>
          </section>

        </div>
      </main>
    </>
  );
}
