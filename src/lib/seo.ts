import type { Metadata } from "next"
import { DEFAULT_OG_IMAGE, SITE_NAME } from "./site"

type PageMeta = {
  title: string
  description: string
  path: string
  image?: string
  imageAlt?: string
  type?: "website" | "article"
  publishedTime?: string
  canonical?: string
  noIndex?: boolean
  noFollow?: boolean
  keywords?: string[]
  ogTitle?: string
  ogDescription?: string
  twitterTitle?: string
  twitterDescription?: string
  twitterImage?: string
  twitterCard?: "summary" | "summary_large_image"
}

function withSiteName(title: string) {
  const clean = title.trim()
  if (!clean) return SITE_NAME
  return clean.includes(SITE_NAME) ? clean : `${clean} | ${SITE_NAME}`
}

export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt,
  type = "website",
  publishedTime,
  canonical,
  noIndex = false,
  noFollow = false,
  keywords,
  ogTitle,
  ogDescription,
  twitterTitle,
  twitterDescription,
  twitterImage,
  twitterCard = "summary_large_image",
}: PageMeta): Metadata {
  const socialTitle = withSiteName(ogTitle || title)
  const socialDescription = (ogDescription || description).trim()
  const pageTitle = withSiteName(title)
  const shareImage = image || DEFAULT_OG_IMAGE
  const twitterShare = twitterImage || shareImage
  const index = !noIndex
  const follow = !noFollow

  return {
    title: { absolute: pageTitle },
    description,
    keywords: keywords && keywords.length > 0 ? keywords : undefined,
    alternates: { canonical: canonical || path },
    openGraph: {
      type,
      siteName: SITE_NAME,
      title: socialTitle,
      description: socialDescription,
      url: canonical || path,
      locale: "en_US",
      images: [{ url: shareImage, alt: imageAlt || socialTitle }],
      ...(type === "article" && publishedTime ? { publishedTime, authors: [SITE_NAME] } : {}),
    },
    twitter: {
      card: twitterCard,
      title: withSiteName(twitterTitle || ogTitle || title),
      description: (twitterDescription || socialDescription).trim(),
      images: [twitterShare],
    },
    robots: {
      index,
      follow,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  }
}
