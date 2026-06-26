import type { NextConfig } from "next";
import path from "node:path";

const isDev = process.env.NODE_ENV === "development";

// No-nonce CSP via headers keeps pages statically rendered / ISR-cacheable
// (a nonce-based CSP would force every page dynamic). 'unsafe-inline' is required
// for Next's framework inline scripts + the consent-gated gtag/fbq init; sources
// are otherwise restricted to an explicit allow-list.
const csp = [
  `default-src 'self'`,
  `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://connect.facebook.net https://www.googleadservices.com https://www.google.com`,
  `style-src 'self' 'unsafe-inline'`,
  `img-src 'self' data: blob: https:`,
  `font-src 'self' data:`,
  `connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://td.doubleclick.net https://www.google.com https://connect.facebook.net https://*.facebook.com`,
  `frame-src 'self' https://www.google.com https://td.doubleclick.net https://googleads.g.doubleclick.net`,
  `object-src 'none'`,
  `base-uri 'self'`,
  `form-action 'self'`,
  `frame-ancestors 'none'`,
  ...(isDev ? [] : [`upgrade-insecure-requests`]),
].join("; ");

const securityHeaders = [
  // CSP is production-only: in dev it interferes with RSC prefetch / HMR fetches
  // (and CSP's value is for the deployed app, not the dev server).
  ...(isDev ? [] : [{ key: "Content-Security-Policy", value: csp }]),
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  ...(isDev
    ? []
    : [
      {
        key: "Strict-Transport-Security",
        value: "max-age=15552000; includeSubDomains",
      },
    ]),
];

const nextConfig: NextConfig = {
  // allow the dev server to be reached from a phone on the LAN (Next 16 blocks
  // cross-origin dev requests otherwise)
  allowedDevOrigins: ["192.168.1.13"],
  turbopack: {
    root: path.resolve(__dirname),
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  }
};


export default nextConfig;
