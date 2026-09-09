export const metadata = {
  title: 'EV Charging Network',
  description:
    'Real-time EV charging station finder with GPS navigation, live availability, and traffic-aware routing.',
  openGraph: {
    title: 'EV Charging Network — OneKByte Labs',
    description:
      'An OCPP-backed station locator with live connector availability, traffic-aware routing, and a Flutter driver app with voice-guided navigation.',
    images: [{ url: '/DEMO_IMAGES/logistics3.webp', alt: 'EV Charging Network station finder and routing app' }],
  },
};

export default function EvChargingNetworkLayout({ children }) {
  return children;
}
