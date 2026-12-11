import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/admin/',
        '/api/',
        '/id/settings',
        '/en/settings',
        '/id/journal',
        '/en/journal',
        '/id/ledger',
        '/en/ledger',
        '/id/reports',
        '/en/reports',
        '/id/budgeting',
        '/en/budgeting',
        '/id/debt',
        '/en/debt',
        '/id/currency',
        '/en/currency',
      ],
    },
    sitemap: 'https://ganakara.saturumah.net/sitemap.xml',
  };
}
