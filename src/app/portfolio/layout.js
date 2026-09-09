export const metadata = {
  title: 'Portfolio',
  description:
    'Case studies and live product deep-dives from OneKByte Labs — edge AI surveillance, anomaly detection and on-premise vision systems shipped across Government, Defence, Banking, Retail, Education, Public Safety, Manufacturing and Healthcare.',
  openGraph: {
    title: 'OneKByte Labs Portfolio — Software & Hardware We Have Shipped',
    description:
      'Explore every OneKByte Labs project by industry: edge AI gateways, anomaly detection platforms, crowd intelligence, and on-premise vision systems that run on existing CCTV.',
    images: [{ url: '/logo.png', alt: 'OneKByte Labs portfolio of AI surveillance projects' }],
  },
};

export default function PortfolioLayout({ children }) {
  return children;
}
