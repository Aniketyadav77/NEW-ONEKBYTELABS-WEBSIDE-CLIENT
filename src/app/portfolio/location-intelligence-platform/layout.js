export const metadata = {
  title: 'Location Intelligence Platform',
  description:
    'Drone and ground-robot inspection intelligence delivered as GPS-mapped reports within two hours — built for Connect Aerospace LLP.',
  openGraph: {
    title: 'Location Intelligence Platform — OneKByte Labs',
    description:
      'YOLOv8 defect detection, human-in-the-loop analyst review, and a GPS-mapped client portal — cutting inspection turnaround from days to hours.',
    images: [{ url: '/DEMO_IMAGES/logistics4.webp', alt: 'Location Intelligence Platform GPS-mapped inspection portal' }],
  },
};

export default function LocationIntelligenceLayout({ children }) {
  return children;
}
