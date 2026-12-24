import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== 'production';

const securityHeaders = [
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  {
    // 'unsafe-eval' is only added in development: Next.js dev mode uses eval() for
    // its error overlay and Fast Refresh debugging. Production builds never call eval(),
    // so the production CSP stays strict without it.
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      `connect-src 'self'${isDev ? ' ws:' : ''}`,
      "frame-ancestors 'none'",
    ].join('; '),
  },
];

const nextConfig: NextConfig = {
  // The root layout lives in app/[lang], so unmatched URLs need app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  async redirects() {
    return [
      // Browsers whose first language is Indonesian ("id", "id-ID", or the legacy "in") get /id.
      {
        source: '/',
        has: [{ type: 'header', key: 'accept-language', value: '(id|in)\\b.*' }],
        destination: '/id',
        permanent: false,
      },
      { source: '/', destination: '/en', permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;