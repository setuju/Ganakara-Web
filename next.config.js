const { withSentryConfig } = require("@sentry/nextjs/config");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Matikan source map saat dev untuk hemat RAM
  productionBrowserSourceMaps: false,
};

// Hanya jalankan plugin Sentry jika sedang di Production (Vercel)
const config = process.env.NODE_ENV === 'production' 
  ? withSentryConfig(nextConfig, {
      org: "ossuary",
      project: "ganakara-web",
      silent: true,
      widenClientFileUpload: true,
    })
  : nextConfig;

module.exports = config;
