const { withSentryConfig } = require("@sentry/nextjs/config");
const createNextIntlPlugin = require('next-intl/plugin');
const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

// Wrap with Serwist (defensive — keeps config loadable if devDeps skipped)
let withSerwist = (config) => config;
try {
  const serwist = require("@serwist/next");
  const withSerwistInit = serwist.default || serwist;
  withSerwist = withSerwistInit({
    swSrc: "src/sw.ts",
    swDest: "public/sw.js",
    disable: process.env.NODE_ENV === "development",
    reloadOnOnline: true,
  });
} catch (e) {
  console.warn("[serwist] not installed, skipping:", e.message);
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  productionBrowserSourceMaps: false,

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com https://*.sentry.io",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: blob: https://api.dicebear.com https://*.googleusercontent.com https://*.githubusercontent.com",
              "font-src 'self' data:",
              "connect-src 'self' https://ganakara-api.onrender.com https://*.sentry.io https://*.vercel-insights.com",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join('; '),
          },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(self), geolocation=()' },
        ],
      },
    ];
  },
};

const configWithIntl = withNextIntl(nextConfig);
const configWithSerwist = withSerwist(configWithIntl);

const finalConfig = process.env.NODE_ENV === 'production'
  ? withSentryConfig(configWithSerwist, {
      org: "ossuary",
      project: "ganakara-web",
      silent: true,
      widenClientFileUpload: true,
    })
  : configWithSerwist;

module.exports = finalConfig;
