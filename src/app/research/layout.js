export const metadata = {
  title: 'Research',
  description:
    'The Edge AI and Computer Vision Lab at OneKByte Labs — research focus areas in low-light detection, on-device model quantisation, and applied LLM incident summarisation.',
  openGraph: {
    title: 'Research — OneKByte Labs',
    description:
      'Model and systems research from the OneKByte AI lab: low-light detection, on-device quantisation, and applied LLM tooling for CCTV video analytics.',
    images: [{ url: '/logo.png', alt: 'OneKByte Labs — Edge AI and Computer Vision Lab' }],
  },
};

export default function ResearchLayout({ children }) {
  return children;
}
