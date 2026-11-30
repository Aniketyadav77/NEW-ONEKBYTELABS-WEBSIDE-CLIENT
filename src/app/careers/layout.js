import { Instrument_Serif } from 'next/font/google';

const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-careers-serif',
  display: 'swap',
});

export const metadata = {
  title: 'Careers',
  description:
    'Join OneKByte Labs in Bengaluru. We are hiring edge ML, forward deployed, full-stack and embedded engineers to put real-time AI on the CCTV India already owns.',
  openGraph: {
    title: 'Careers — OneKByte Labs',
    description:
      'Teach a ten-year-old camera to think. Open roles at OneKByte Labs, building edge AI video analytics for existing CCTV infrastructure.',
    images: [{ url: '/team/the-team-image.jpeg', alt: 'The OneKByte Labs team' }],
  },
};

export default function CareersLayout({ children }) {
  return <div className={serif.variable}>{children}</div>;
}
