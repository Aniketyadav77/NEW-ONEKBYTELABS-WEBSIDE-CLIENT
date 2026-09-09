export const metadata = {
  title: 'Fleet Management Platform',
  description:
    'Real-time fleet tracking and dispatching platform with full visibility over every vehicle, driver, and route — built for the world\'s largest logistics company.',
  openGraph: {
    title: 'Fleet Management Platform — OneKByte Labs',
    description:
      'Live GPS tracking, geofencing, traffic-aware dispatch routing and fleet analytics, running on a Firebase realtime backend.',
    images: [{ url: '/DEMO_IMAGES/logistics1.webp', alt: 'Fleet Management Platform live tracking dashboard' }],
  },
};

export default function FleetManagementLayout({ children }) {
  return children;
}
