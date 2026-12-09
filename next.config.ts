import type { NextConfig } from "next";

import legacyRedirects from "./lib/legacy-redirects.json";

// Report-only: browsers log violations but never block anything, so this
// cannot break GA, Tawk.to, the CRM script or the booking iframe. Switch to
// Content-Security-Policy once the console shows no violations.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://*.google-analytics.com https://*.tawk.to https://the-active-solutions.vercel.app",
  "style-src 'self' 'unsafe-inline' https://*.tawk.to https://fonts.googleapis.com",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https://*.tawk.to https://fonts.gstatic.com",
  "connect-src 'self' https://blogs.graphicwolves.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.tawk.to wss://*.tawk.to https://the-active-solutions.vercel.app",
  "media-src 'self' blob: https:",
  "frame-src 'self' https://the-active-solutions.vercel.app https://*.tawk.to https://www.youtube.com https://player.vimeo.com",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const securityHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Content-Security-Policy-Report-Only", value: contentSecurityPolicy },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // Explicit 301: permanent: true would produce a 308. Queries pass through.
      // Absolute destinations normalize host and legacy path in a single hop.
      ...Object.entries(legacyRedirects).map(([source, path]) => ({
        source,
        destination: "https://graphicwolves.com" + path,
        statusCode: 301 as const,
      })),
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "www.graphicwolves.com" }],
        destination: "https://graphicwolves.com/:path*",
        statusCode: 301,
      },
    ];
  },
  experimental: {
    inlineCss: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'blogs.graphicwolves.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.blogs.graphicwolves.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
