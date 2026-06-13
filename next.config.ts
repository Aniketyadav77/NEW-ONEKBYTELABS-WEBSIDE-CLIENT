import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // @ts-ignore: Next.js 16 type definition doesn't include these, but we want them disabled in dev
  devIndicators: {
    appIsrStatus: false,
    buildActivity: false,
  } as any,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'plus.unsplash.com' },
    ],
  },
};

export default nextConfig;

