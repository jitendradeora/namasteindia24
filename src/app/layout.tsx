import type { Metadata, Viewport } from "next"
import { Suspense } from "react"
import { GoogleTagManager } from "@next/third-parties/google"
import { DM_Sans, Marcellus } from "next/font/google"
import { AnalyticsListener } from "@/components/AnalyticsListener"
import { JsonLd } from "@/components/JsonLd"
import { trackAttrs } from "@/lib/analytics"
import { jsonGraph, organization, website } from "@/lib/schema"
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site"
import { getGlobalSeoSchema } from "@/lib/wp/seo"
import "./globals.css"

const GTM_ID = "GTM-W2XT2QBT"

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-dm-sans",
  display: "swap",
})

const marcellus = Marcellus({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-marcellus",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(new URL(SITE_URL).origin),
  title: {
    default: `India & Nepal Tours and Travel Journeys | ${SITE_NAME}`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Travel with local friends in India on private tours and journeys across India, Nepal and North India, with authentic experiences and 24/7 support.",
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "travel",
  keywords: [
    "India tours",
    "Nepal tours",
    "private tours India",
    "Rajasthan tour",
    "tailor-made India travel",
    "Namaste India 24",
  ],
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/brand/namaste-india-24-logo.webp" }],
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    title: `India & Nepal Tours and Travel Journeys | ${SITE_NAME}`,
    description:
      "Travel with local friends in India on private tours and journeys across India, Nepal and North India, with authentic experiences and 24/7 support.",
    url: SITE_URL,
    images: [{ url: DEFAULT_OG_IMAGE, alt: `${SITE_NAME} travel experiences` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `India & Nepal Tours and Travel Journeys | ${SITE_NAME}`,
    description:
      "Travel with local friends in India on private tours and journeys across India, Nepal and North India, with authentic experiences and 24/7 support.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
}

export const viewport: Viewport = {
  themeColor: "#173d2d",
  width: "device-width",
  initialScale: 1,
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const globalSchema = await getGlobalSeoSchema()
  return (
    <html lang="en" className={`${dmSans.variable} ${marcellus.variable}`}>
      <head>
        <link rel="preconnect" href="https://cms.namasteindia24.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://cms.namasteindia24.com" />
      </head>
      <body>
        <Suspense fallback={null}>
          <AnalyticsListener />
        </Suspense>
        <a
          className="skip-link"
          href="#main"
          {...trackAttrs({
            buttonName: "Skip to content",
            buttonId: "skip-to-content",
            buttonLocation: "Header",
          })}
        >
          Skip to content
        </a>
        {children}
        <JsonLd data={globalSchema || jsonGraph(organization, website)} />
        <GoogleTagManager gtmId={GTM_ID} />
      </body>
    </html>
  )
}
