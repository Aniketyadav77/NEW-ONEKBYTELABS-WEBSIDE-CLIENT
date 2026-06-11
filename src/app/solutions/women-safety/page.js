import DetailTemplate from '@/components/solutions/DetailTemplate';
import { getSectorById } from '@/components/solutions/sectorData';

export const metadata = {
  title: 'AI CCTV Surveillance for Women Safety in Public Spaces',
  description:
    'Proactive AI-powered CCTV surveillance designed for women safety. Detect suspicious following, distress behavior, and unsafe situations in real time — on your existing cameras, with instant alerts to authorities.',
  openGraph: {
    title: 'Women Safety AI Surveillance — Proactive CCTV Security',
    description:
      'Edge AI video analytics for women safety. Real-time anomaly detection and instant alerts on existing CCTV cameras. No new hardware required.',
    images: [{ url: '/logo.png', alt: 'AI-powered CCTV surveillance for women safety in public spaces' }],
  },
};

export default function WomenSafetyPage() {
  const sector = getSectorById('women-safety');
  return <DetailTemplate sector={sector} />;
}
