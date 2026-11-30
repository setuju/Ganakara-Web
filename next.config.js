const { withSentryConfig } = require("@sentry/nextjs/config");
const withNextIntl = require('next-intl/plugin')(
  './src/i18n.ts'
);

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
};

// Wrapping dengan withNextIntl, lalu withSentryConfig
const configWithIntl = withNextIntl(nextConfig);

const finalConfig = process.env.NODE_ENV === 'production'
  ? withSentryConfig(configWithIntl, {
      org: "ossuary",
      project: "ganakara-web",
      silent: true,
      widenClientFileUpload: true,
    })
  : configWithIntl;

module.exports = finalConfig;
