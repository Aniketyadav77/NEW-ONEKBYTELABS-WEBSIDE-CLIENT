import { Hanken_Grotesk } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Analytics } from '@vercel/analytics/next';

const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-hanken',
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'OneKByte Labs — AI-Powered CCTV Surveillance Systems',
    template: '%s | OneKByte AI Surveillance',
  },
  description:
    'OneKByte Labs delivers enterprise-grade AI-powered CCTV surveillance systems with real-time anomaly detection, edge AI video analytics, and scalable security solutions for small businesses and large enterprises — no camera replacements required.',
  keywords: [
    'AI powered CCTV surveillance system',
    'AI powered CCTV surveillance',
    'AI cameras',
    'CCTV security',
    'edge AI video analytics',
    'AI surveillance for small business',
    'enterprise-grade CCTV security',
    'scalable security solutions',
    'real-time anomaly detection',
    'edge AI processing',
    'smart CCTV cameras',
    'AI security system India',
  ],
  authors: [{ name: 'OneKByte Labs', url: 'https://onekbyte.ai' }],
  creator: 'OneKByte Labs',
  metadataBase: new URL('https://onekbyte.ai'),
  openGraph: {
    title: 'OneKByte Labs — AI-Powered CCTV Surveillance Systems',
    description:
      'Transform any existing CCTV into an intelligent AI surveillance system. Real-time threat detection, edge processing, and enterprise-grade security for businesses of all sizes.',
    type: 'website',
    locale: 'en_IN',
    url: 'https://onekbyte.ai',
    siteName: 'OneKByte Labs',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'OneKByte Labs — AI-Powered CCTV Surveillance System',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OneKByte Labs — AI-Powered CCTV Surveillance Systems',
    description:
      'Transform any existing CCTV into an intelligent AI surveillance system with real-time anomaly detection and edge AI video analytics.',
    images: ['/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${hanken.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        {/* Geist font via Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased overflow-x-hidden">
        {/* Hardware Blueprint Background Grid — fixed layer */}
        <div
          className="fixed inset-0 pointer-events-none overflow-hidden"
          style={{ zIndex: -10 }}
        >
          {/* Blueprint grid */}
          <div className="absolute inset-0 hardware-grid moving-bg" />
          {/* Ambient orange blur — top left */}
          <div
            className="absolute rounded-full"
            style={{
              top: '-20%', left: '-10%',
              width: '70vw', height: '70vw',
              background: 'radial-gradient(circle, rgba(255,107,0,0.07) 0%, transparent 70%)',
              filter: 'blur(80px)',
              animation: 'floatA 18s ease-in-out infinite',
            }}
          />
          {/* Ambient blur — bottom right */}
          <div
            className="absolute rounded-full"
            style={{
              bottom: '-20%', right: '-10%',
              width: '60vw', height: '60vw',
              background: 'radial-gradient(circle, rgba(160,65,0,0.05) 0%, transparent 70%)',
              filter: 'blur(100px)',
              animation: 'floatB 22s ease-in-out infinite',
            }}
          />
        </div>
        <Navbar />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
