export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: 'https://onekbyte.ai/sitemap.xml',
    host: 'https://onekbyte.ai',
  };
}
