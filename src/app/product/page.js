import Link from 'next/link';

export const metadata = {
  title: 'Edge AI Compute Hardware',
  description:
    'Technical specifications for the OneKByte Edge-AI Compute Node — the on-premises hardware that powers our AI-powered CCTV surveillance system with real-time anomaly detection at under 2ms latency.',
  openGraph: {
    title: 'Edge AI Compute Node — OneKByte AI Surveillance Hardware',
    description:
      'Fanless, IP67-rated edge AI hardware for scalable CCTV security and video analytics. Powers AI cameras with 15 TOPS neural inference — no cloud required.',
    images: [{ url: '/product_image1.png', alt: 'OneKByte Labs Edge AI Compute Node — AI powered CCTV hardware' }],
  },
};

const specSections = [
  {
    id: 'MODULE 01',
    label: 'Compute Architecture',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="3"/><path d="M8 2v20M16 2v20M2 8h20M2 16h20"/>
      </svg>
    ),
    specs: [
      { label: 'CPU Architecture',   value: 'RISC-V 64-bit, 8-core' },
      { label: 'Neural Engine',       value: '8× NPU Cores, 15 TOPS' },
      { label: 'Memory (RAM)',        value: '16 GB LPDDR5 @ 6400 MT/s' },
      { label: 'Storage',             value: '256 GB NVMe SSD, 3500 MB/s r/w' },
      { label: 'Inference Latency',   value: '< 2ms end-to-end' },
      { label: 'Clock Speed',         value: '3.2 GHz base / 4.1 GHz boost' },
    ],
  },
  {
    id: 'MODULE 02',
    label: 'Vision & Sensing',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"/><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      </svg>
    ),
    specs: [
      { label: 'Camera Inputs',       value: '4× MIPI CSI-2 (4-lane)' },
      { label: 'Max Resolution',      value: '4K @ 60 FPS per stream' },
      { label: 'Frame Throughput',    value: '1200 FPS (batched INT8)' },
      { label: 'Depth Sensing',       value: 'Structured light + ToF' },
      { label: 'LiDAR Interface',     value: '360° point cloud @ 20Hz' },
      { label: 'ISP Pipeline',        value: '14-bit HDR, WDR 120dB' },
    ],
  },
  {
    id: 'MODULE 03',
    label: 'Connectivity',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
    specs: [
      { label: 'Ethernet',            value: '2× 10 GbE (SFP+)' },
      { label: 'Wireless',            value: 'Wi-Fi 6E + Bluetooth 5.3' },
      { label: '5G Modem',            value: 'Optional M.2 5G NR Sub-6GHz' },
      { label: 'USB',                 value: '2× USB 3.2 Gen 2 (10 Gbps)' },
      { label: 'Serial / GPIO',       value: 'RS-485, CAN-FD, 32× GPIO' },
      { label: 'Fiber Backhaul',      value: 'DWDM multi-plex, 100 Gbps' },
    ],
  },
  {
    id: 'MODULE 04',
    label: 'Security & Compliance',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    specs: [
      { label: 'Encryption',          value: 'AES-256 GCM hardware accelerated' },
      { label: 'Auth Protocol',       value: 'mTLS v1.3 with hardware TPM 2.0' },
      { label: 'Secure Boot',         value: 'Verified boot chain, PKI-signed' },
      { label: 'Data at Rest',        value: 'FIPS 140-3 Level 2 compliant' },
      { label: 'Tamper Detection',    value: 'Physical intrusion sensor + erase' },
      { label: 'Certifications',      value: 'CE, FCC, UL, RoHS' },
    ],
  },
  {
    id: 'MODULE 05',
    label: 'Physical & Environmental',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/>
      </svg>
    ),
    specs: [
      { label: 'Dimensions',          value: '160 × 120 × 45 mm' },
      { label: 'Weight',              value: '780 g' },
      { label: 'Thermal',             value: '0dB fanless, passive cooling' },
      { label: 'IP Rating',           value: 'IP67 — dust-tight, waterproof' },
      { label: 'Temp Range',          value: '-40°C to +85°C operating' },
      { label: 'Power Consumption',   value: '12–18W typical TDP' },
    ],
  },
  {
    id: 'MODULE 06',
    label: 'Software & SDK',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
    specs: [
      { label: 'OS',                  value: 'OneKByte EdgeOS (Linux LTS base)' },
      { label: 'ML Runtimes',         value: 'ONNX, TFLite, PyTorch Mobile' },
      { label: 'Orchestration',       value: 'Kubernetes (K3s) compatible' },
      { label: 'OTA Updates',         value: 'Signed delta OTA, A/B partitioning' },
      { label: 'Management API',      value: 'REST + gRPC, Prometheus metrics' },
      { label: 'Dev Tools',           value: 'VSCode extension, Docker registry' },
    ],
  },
];

export default function ProductPage() {
  return (
    <>
      <main className="relative z-10 pt-32 pb-16 px-6">
        <div className="max-w-6xl mx-auto">

          {/* ── Page Header ─────────────────────────────── */}
          <div className="text-center mb-16 fade-up">
            <div className="status-chip mx-auto mb-6 w-fit">
              <span className="relative flex h-2 w-2">
                <span className="ping-dot absolute inline-flex h-full w-full rounded-full bg-[#FF6B00] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF6B00]" />
              </span>
              <span className="label-caps text-[#FF6B00]">Production Ready · v1.0</span>
            </div>
            <h1
              className="font-extrabold text-[#1A1A1A] mb-5 tracking-tight"
              style={{ fontSize: 'clamp(36px, 5vw, 60px)', lineHeight: '1.08' }}
            >
              Edge-AI Compute Node
            </h1>
            <p className="text-lg text-[#5a4136] max-w-2xl mx-auto leading-relaxed">
              Full technical specifications for our flagship edge deployment hardware.
              Engineered for uncompromised real-time neural inference at the source.
            </p>
          </div>

          {/* ── Hero Stats Strip ─────────────────────────── */}
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 fade-up fade-up-d1"
          >
            {[
              { value: '15 TOPS', label: 'AI Compute' },
              { value: '<2 ms',   label: 'Latency'     },
              { value: 'IP67',    label: 'Protection'  },
              { value: '0 dB',    label: 'Noise Level' },
            ].map((s) => (
              <div key={s.label} className="neo-stat rounded-2xl p-6 text-center">
                <div className="text-2xl font-extrabold text-[#FF6B00] mb-1">{s.value}</div>
                <div className="label-caps text-[#5a4136]/80" style={{ fontSize: '10px' }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* ── Spec Panels Grid ─────────────────────────── */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {specSections.map((section, idx) => (
              <div
                key={section.id}
                className="glass-card rounded-2xl p-8 hover:scale-[1.01] transition-all duration-300"
                style={{ animationDelay: `${idx * 0.08}s` }}
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 rounded-xl bg-[rgba(255,107,0,0.08)] border border-[rgba(255,107,0,0.15)] text-[#FF6B00]">
                    {section.icon}
                  </div>
                  <div>
                    <p className="label-caps text-[#FF6B00]" style={{ fontSize: '10px' }}>{section.id}</p>
                    <h3 className="text-lg font-bold text-[#1A1A1A]">{section.label}</h3>
                  </div>
                </div>
                {/* Spec rows */}
                <ul className="space-y-3">
                  {section.specs.map((spec, i) => (
                    <li
                      key={i}
                      className={`flex justify-between text-sm py-1.5 ${
                        i < section.specs.length - 1 ? 'border-b border-white/40' : ''
                      }`}
                    >
                      <span className="text-[#5a4136]">{spec.label}</span>
                      <span className="font-semibold text-[#1A1A1A] text-right ml-4 max-w-[55%]">
                        {spec.value}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* ── CTA ─────────────────────────────────────── */}
          <div className="glass-card rounded-3xl p-10 md:p-14 text-center">
            <p className="label-caps text-[#FF6B00] mb-4">Interested in deploying Edge-AI?</p>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1A1A1A] mb-5">
              Request a hardware evaluation unit
            </h2>
            <p className="text-[#5a4136] leading-relaxed mb-8 max-w-lg mx-auto">
              Our team will match you with the right configuration and guide you through
              integration with your existing vision pipeline.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-3.5 bg-[#FF6B00] text-white rounded-full font-bold text-sm hover:bg-[#1A1A1A] transition-all hover:scale-105"
              >
                Request Eval Unit
              </Link>
              <a
                href="#"
                className="px-8 py-3.5 border border-[#FF6B00] text-[#FF6B00] rounded-full font-bold text-sm hover:bg-[#FF6B00] hover:text-white transition-all hover:scale-105"
              >
                Download Datasheet
              </a>
            </div>
          </div>

        </div>
      </main>
    </>
  );
}
