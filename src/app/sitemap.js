const BASE_URL = 'https://onekbyte.ai';

export default function sitemap() {
  const now = new Date();

  const staticRoutes = [
    { url: `${BASE_URL}`,                              changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${BASE_URL}/about`,                        changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/contact`,                      changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/product`,                      changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${BASE_URL}/solutions`,                    changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${BASE_URL}/solutions/jewellery-retail`,   changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/solutions/banking`,            changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/solutions/education`,          changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/solutions/government`,         changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/solutions/public-safety`,      changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/solutions/women-safety`,       changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/careers`,                      changeFrequency: 'weekly',  priority: 0.7 },
    { url: `${BASE_URL}/privacy`,                      changeFrequency: 'yearly',  priority: 0.3 },
  ];

  return staticRoutes.map((route) => ({
    ...route,
    lastModified: now,
  }));
}
