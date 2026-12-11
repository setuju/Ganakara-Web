import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://ganakara.saturumah.net';
  const locales = ['id', 'en'];
  const legalPages = ['terms', 'privacy', 'cookies', 'user-agreement'];

  const routes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
  ];

  locales.forEach((locale) => {
    // Public pages
    routes.push({ url: `${baseUrl}/${locale}/login`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 });
    routes.push({ url: `${baseUrl}/${locale}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 });
    
    // Legal pages
    legalPages.forEach((page) => {
      routes.push({ url: `${baseUrl}/${locale}/legal/${page}`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.4 });
    });
  });

  return routes;
}
