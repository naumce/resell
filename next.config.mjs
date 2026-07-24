import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Real Oskar Plast photography will be served from /public/media or a future CMS/CDN.
    // Remote patterns are intentionally empty until a real image host is confirmed.
    remotePatterns: [],
    formats: ['image/avif', 'image/webp'],
  },
};

export default withNextIntl(nextConfig);
