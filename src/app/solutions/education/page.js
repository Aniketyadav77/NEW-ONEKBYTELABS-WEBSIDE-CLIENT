import DetailTemplate from '@/components/solutions/DetailTemplate';
import { getSectorById } from '@/components/solutions/sectorData';

export const metadata = {
  title: 'AI CCTV Security for Schools & Universities',
  description:
    'AI-powered CCTV surveillance for educational campuses. Automated attendance tracking, unknown person detection, and real-time anomaly alerts — deployed on your existing cameras for small schools and large universities alike.',
  openGraph: {
    title: 'Campus AI Surveillance — Smart CCTV Security for Education',
    description:
      'Scalable AI cameras and edge AI video analytics for educational institutions. Real-time threat detection and student safety on existing CCTV infrastructure.',
    images: [{ url: '/logo.png', alt: 'AI-powered CCTV surveillance for school and university campus security' }],
  },
};

export default function EducationPage() {
  const sector = getSectorById('education');
  return <DetailTemplate sector={sector} />;
}
