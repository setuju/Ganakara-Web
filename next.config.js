const { withSentryConfig } = require("@sentry/nextjs/config");
const createNextIntlPlugin = require('next-intl/plugin');
const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
};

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
