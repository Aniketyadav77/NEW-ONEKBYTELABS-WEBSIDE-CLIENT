export const metadata = {
  title: 'Transport Management Platform',
  description:
    'Unified vendor tracking control tower for transport logistics: fuses Truck GPS, Driver SIM, and E-Lock signals with discrepancy detection and AI trip insights.',
  openGraph: {
    title: 'Transport Management Platform — OneKByte Labs',
    description:
      'A single control tower that fuses three vendor telemetry sources per trip, flags location discrepancies over 500m, and surfaces AI-generated trip insights.',
    images: [{ url: '/DEMO_IMAGES/logistics2.webp', alt: 'Transport Management Platform control tower dashboard' }],
  },
};

export default function TransportManagementLayout({ children }) {
  return children;
}
