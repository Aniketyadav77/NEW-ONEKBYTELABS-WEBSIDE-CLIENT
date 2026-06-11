import DetailTemplate from '@/components/solutions/DetailTemplate';
import { getSectorById } from '@/components/solutions/sectorData';

export const metadata = {
  title: 'AI CCTV Security for Jewellery Retail Stores',
  description:
    'Protect high-value jewellery inventory with AI-powered CCTV surveillance. Real-time theft detection, armed threat alerts, and staff movement tracking — on your existing cameras. No replacements needed.',
  openGraph: {
    title: 'AI-Powered CCTV Security for Jewellery Retail — OneKByte Labs',
    description:
      'Edge AI video analytics for jewellery stores. Instant anomaly detection, shoplifting prevention, and 24/7 surveillance on existing CCTV infrastructure.',
    images: [{ url: '/bank_image.png', alt: 'AI surveillance system for jewellery retail CCTV security' }],
  },
};

export default function JewelleryRetailPage() {
  const sector = getSectorById('jewellery-retail');
  return <DetailTemplate sector={sector} />;
}
