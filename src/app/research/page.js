import Link from 'next/link';
import Image from 'next/image';

export default function ResearchPage() {
  return (
    <main className="relative z-10 pt-40 sm:pt-48 pb-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">

        {/* ── Page Header ─────────────────────────────── */}
        <div className="text-center mb-20 fade-up">
          <h1
            className="font-extrabold text-[#1A1A1A] mb-6 tracking-tight"
            style={{ fontSize: 'clamp(36px, 5vw, 60px)', lineHeight: '1.08' }}
          >
            Research at the edge,<br />
            <span className="text-[#FF6B00]">not in a distant cloud</span>
          </h1>
        </div>

        {/* ══════════════════════════════════════════════════════
            APPROACH — why the constraint shapes the work
        ══════════════════════════════════════════════════════ */}
        <section className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

            <div className="flex flex-col justify-center gap-6">
              <h2 className="text-4xl font-bold tracking-tight text-[#0B0F19] leading-tight">
                Most vision models are built for benchmarks.<br />
                <span className="text-[#FF6B00]">We build for footage nobody curated.</span>
              </h2>
              <p className="text-base text-[#525866] leading-relaxed">
                Real CCTV footage is dim, compressed, and running on hardware that was never
                budgeted for AI. A model that scores well on a clean benchmark can fall apart on
                a grainy night-time stream from a decade-old analog camera — and that&rsquo;s exactly
                the footage most of India&rsquo;s 20 million+ surveillance points actually produce.
              </p>
              <p className="text-base text-[#525866] leading-relaxed">
                So our research process starts from the constraint, not the leaderboard: every
                model has to run in real time on-device, on streams the team didn&rsquo;t get to
                hand-pick.
              </p>
            </div>

            <div className="relative bg-[#FAFAFA] rounded-3xl p-6 sm:p-8 shadow-[8px_8px_16px_#e1e1e1,-8px_-8px_16px_#ffffff] border border-[#F2F0EA] overflow-hidden">
              <div className="absolute top-8 left-0 bottom-8 w-[6px] bg-[#FF6B00] rounded-r-lg shadow-[0_0_12px_rgba(255,107,0,0.4)]" />
              <div className="pl-4 flex flex-col gap-6">
                <span className="font-mono text-xs text-[#FF6B00] tracking-widest uppercase font-bold">
                  Working Principles
                </span>
                <div className="flex flex-col gap-5">
                  <div>
                    <h4 className="text-sm font-bold text-[#0B0F19]">On-device by default</h4>
                    <p className="text-xs text-[#525866] mt-1 leading-relaxed">
                      If a model can&rsquo;t run at the edge, it doesn&rsquo;t ship — cloud offload isn&rsquo;t a fallback.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0B0F19]">Real footage, not clean datasets</h4>
                    <p className="text-xs text-[#525866] mt-1 leading-relaxed">
                      Evaluated against the same compressed, low-light streams our devices see in the field.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0B0F19]">Small team, fast iteration</h4>
                    <p className="text-xs text-[#525866] mt-1 leading-relaxed">
                      Bootstrapped, not venture-paced — we ship working prototypes over polished papers.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            EDGE GATEWAY — the hardware this research ships on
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
                  We don&rsquo;t sell cameras. We sell intelligence. Our compact NVIDIA-powered edge devices plug into your local network, auto-discover existing ONVIF streams, and begin analyzing footage in real-time.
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
                <Image src="/new-blackbox.png" alt="OneKByte Edge Gateway" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            CTA
        ══════════════════════════════════════════════════════ */}
        <section>
          <div className="relative bg-[#FAFAFA] rounded-3xl p-8 sm:p-12 text-center shadow-[8px_8px_16px_#e1e1e1,-8px_-8px_16px_#ffffff] border border-[#F2F0EA] overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
            <div className="relative z-10 max-w-lg mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-[#0B0F19] mb-4">
                See this research shipped as product
              </h2>
              <p className="text-sm text-[#525866] leading-relaxed mb-8">
                Our research work shows up as live case studies in the portfolio, with the
                deployment details behind it.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/portfolio#research"
                  className="inline-block bg-[#FF6B00] text-white font-bold text-sm px-8 py-4 rounded-full tracking-wide hover:bg-[#a04100] transition-colors"
                >
                  View in Portfolio →
                </Link>
                <Link
                  href="/contact"
                  className="inline-block bg-[#FAFAFA] text-[#FF6B00] font-bold text-sm px-8 py-4 rounded-full tracking-wide shadow-[6px_6px_12px_#e1e1e1,-6px_-6px_12px_#ffffff] hover:shadow-[8px_8px_16px_#e1e1e1,-8px_-8px_16px_#ffffff] transition-shadow"
                >
                  Talk to the Lab
                </Link>
              </div>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
