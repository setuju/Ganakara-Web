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
