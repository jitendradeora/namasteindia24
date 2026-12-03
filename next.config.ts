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
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 768, 1024, 1280, 1536, 1920],
    imageSizes: [128, 256, 384, 480],
    qualities: [65, 75],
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
        ],
      },
    ]
  },
}

export default nextConfig
