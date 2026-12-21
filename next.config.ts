import type { NextConfig } from "next"

// "/" means the site is served at the domain root. The IP deploy sets
// NEXT_PUBLIC_BASE_PATH=/namasteindia24. An empty value is dropped by
// Windows when npm starts, so a root build passes "/" instead.
const configuredBasePath = process.env.NEXT_PUBLIC_BASE_PATH
const basePath =
  !configuredBasePath || configuredBasePath === "/"
    ? ""
    : configuredBasePath

const nextConfig: NextConfig = {
  output: "standalone",
  distDir: process.env.NEXT_DIST_DIR || ".next",
  trailingSlash: true,
  ...(basePath ? { basePath } : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  poweredByHeader: false,
  experimental: {
    inlineCss: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [128, 256, 384, 480],
    qualities: [65, 75],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    dangerouslyAllowLocalIP: true,
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        pathname: "/namasteindia24/cms/wp-content/uploads/**",
      },
      {
        protocol: "http",
        hostname: "213.210.36.12",
        pathname: "/cms.namasteindia24.com/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "cms.namasteindia24.com",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "namasteindia24.com",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "www.namasteindia24.com",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/our-blogs", destination: "/blogs/", permanent: true },
      { source: "/our-blogs/", destination: "/blogs/", permanent: true },
    ]
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
          {
            key: "Content-Security-Policy-Report-Only",
            value: [
              "default-src 'self'",
              "base-uri 'self'",
              "object-src 'none'",
              "form-action 'self'",
              "frame-src https://challenges.cloudflare.com",
              "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.googletagmanager.com https://www.google-analytics.com",
              "style-src 'self' 'unsafe-inline'",
              "font-src 'self' data:",
              "img-src 'self' data: blob: https://cms.namasteindia24.com https://namasteindia24.com https://www.namasteindia24.com http://213.210.36.12 http://localhost",
              "connect-src 'self' https://challenges.cloudflare.com https://www.googletagmanager.com https://www.google-analytics.com https://region1.google-analytics.com https://cms.namasteindia24.com",
            ].join("; "),
          },
        ],
      },
    ]
  },
}

export default nextConfig
