import DetailTemplate from '@/components/solutions/DetailTemplate';
import { getSectorById } from '@/components/solutions/sectorData';

export const metadata = {
  title: 'AI CCTV Security for Government & Public Offices',
  description:
    'Enterprise-grade AI-powered CCTV surveillance for government offices and public institutions. Automated workforce monitoring, premises security, and real-time anomaly detection on existing cameras.',
  openGraph: {
    title: 'Government AI Surveillance — Smart CCTV Security for Public Offices',
    description:
      'Scalable edge AI video analytics and CCTV security for government buildings. No cloud dependency, on-premises processing, enterprise-grade compliance.',
    images: [{ url: '/logo.png', alt: 'AI-powered CCTV surveillance for government office security' }],
  },
};

export default function GovernmentPage() {
  const sector = getSectorById('government');
  return <DetailTemplate sector={sector} />;
}
