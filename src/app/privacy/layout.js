export const metadata = {
  title: 'Privacy Statement',
  description:
    'How OneKByte Labs handles personal data, video and biometric identifiers — our role as controller and processor, edge-first processing, retention, security and your rights under the DPDP Act and GDPR.',
  alternates: { canonical: '/privacy' },
  openGraph: {
    title: 'Privacy Statement — OneKByte Labs',
    description:
      'What we collect, what we deliberately do not collect, and how video processed by our edge AI systems is handled.',
    url: '/privacy',
  },
  robots: { index: true, follow: true },
};

export default function PrivacyLayout({ children }) {
  return children;
}
