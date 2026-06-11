import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable core web vitals compression
  compress: true,
  // Enable SWC based minification for faster builds

  // Enable React strict mode for developer warnings
  reactStrictMode: true,
  // Disable the powered‑by header for a leaner response
  poweredByHeader: false,

  // Image optimization for external sources (Unsplash)
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'assets.mixkit.co' },
    ],
    formats: ['image/avif', 'image/webp'],
  },

  // Production HTTP headers – caching & security
  async headers() {
    return [
      // Stream videos inline, enable byte‑range requests, and cache aggressively
      {
        source: '/videos/:path*',
        headers: [
          { key: 'Content-Disposition', value: 'inline' },
          { key: 'Accept-Ranges', value: 'bytes' },
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
        ],
      },
      // Aggressive caching for images
      {
        source: '/images/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      // Security hardening headers for all routes
      {
        source: '/:path*',
        headers: [
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
  // Enable experimental TurboPack (already default) and future‑proofing flags
  experimental: {
    // Future improvements – keep Turbopack enabled
    // No additional flags needed for now
  },
};

export default nextConfig;
