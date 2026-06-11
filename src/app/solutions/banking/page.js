import DetailTemplate from '@/components/solutions/DetailTemplate';
import { getSectorById } from '@/components/solutions/sectorData';

export const metadata = {
  title: 'AI CCTV Security for Banks & ATMs',
  description:
    'Enterprise-grade AI-powered CCTV surveillance for banks and ATMs. Detect armed threats, ATM skimming, and suspicious behavior in real time — on existing cameras with zero cloud dependency.',
  openGraph: {
    title: 'AI Threat Detection for Banks & ATMs — OneKByte AI Surveillance',
    description:
      'Scalable AI cameras and edge AI video analytics for banking security. Instant anomaly detection and CCTV security for small branches to large enterprise networks.',
    images: [{ url: '/bank_image.png', alt: 'AI-powered CCTV surveillance system for bank and ATM security' }],
  },
};

export default function BankingPage() {
  const sector = getSectorById('banking');
  return <DetailTemplate sector={sector} />;
}
