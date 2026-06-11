import DetailTemplate from '@/components/solutions/DetailTemplate';
import { getSectorById } from '@/components/solutions/sectorData';

export const metadata = {
  title: 'AI CCTV Surveillance for Public Safety & Smart Cities',
  description:
    'AI-powered CCTV surveillance for public spaces, roads, and smart cities. Real-time crowd monitoring, incident detection, and multi-agency alert routing on existing CCTV infrastructure — scalable from a single camera to a city-wide network.',
  openGraph: {
    title: 'Public Safety AI Surveillance — Smart CCTV for Cities & Highways',
    description:
      'Edge AI video analytics for city surveillance. Real-time anomaly detection, crowd density monitoring, and scalable CCTV security for public safety missions.',
    images: [{ url: '/indian_city.png', alt: 'AI-powered CCTV surveillance system for public safety and smart cities' }],
  },
};

export default function PublicSafetyPage() {
  const sector = getSectorById('public-safety');
  return <DetailTemplate sector={sector} />;
}
