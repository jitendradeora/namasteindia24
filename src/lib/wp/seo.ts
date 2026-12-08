import { cache } from "react"
import { SITE_URL } from "@/lib/site"
import { wpQuery } from "@/lib/wp/client"

export const namasteSeoFields = `
  title
  metaDescription
  focusKeyphrase
  metaKeywords
  canonicalUrl
  robotsIndex
  robotsFollow
  opengraphTitle
  opengraphDescription
  opengraphImage { sourceUrl altText }
  twitter { card title description image }
  schema { raw }
`

type ImageNode = { sourceUrl?: string | null; altText?: string | null } | null

export type NamasteSeoNode = {
  title?: string | null
  metaDescription?: string | null
  focusKeyphrase?: string | null
  metaKeywords?: string | null
  canonicalUrl?: string | null
  robotsIndex?: string | null
  robotsFollow?: string | null
  opengraphTitle?: string | null
  opengraphDescription?: string | null
  opengraphImage?: ImageNode
  twitter?: {
    card?: string | null
    title?: string | null
    description?: string | null
    image?: string | null
  } | null
  schema?: { raw?: string | null } | null
} | null

export type SeoMetadata = {
  title: string
  description: string
  path: string
  image: string
  imageAlt: string
  canonical: string
  noIndex: boolean
  noFollow: boolean
  keywords: string[]
  ogTitle: string
  ogDescription: string
  twitterTitle: string
  twitterDescription: string
  twitterImage: string
  twitterCard: "summary" | "summary_large_image"
  schema: object | null
}

function text(value: string | null | undefined) {
  return (value ?? "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim()
}

function publicPath(value: string, fallback: string) {
  if (!value) return fallback
  if (value.startsWith("/")) return value.endsWith("/") || value === "/" ? value : `${value}/`
  try {
    const url = new URL(value)
    const site = new URL(SITE_URL)
    if (url.hostname === site.hostname || url.hostname === "localhost") {
      let path = url.pathname || "/"
      const prefix = site.pathname.replace(/\/$/, "")
      if (prefix && (path === prefix || path.startsWith(`${prefix}/`))) {
        path = path.slice(prefix.length) || "/"
      }
      if (!path.startsWith("/")) path = `/${path}`
      return path.endsWith("/") ? path : `${path}/`
    }
  } catch {
    return fallback
  }
  return fallback
}

export function parseSchemaRaw(raw: string | null | undefined): object | null {
  const value = (raw ?? "").trim()
  if (!value) return null
  try {
    const parsed = JSON.parse(value) as unknown
    return parsed && typeof parsed === "object" ? (parsed as object) : null
  } catch {
    return null
  }
}

export function mapNamasteSeo(
  node: NamasteSeoNode | undefined,
  fallback: { title: string; description: string; image: string; imageAlt?: string; path: string },
): SeoMetadata {
  const title = text(node?.title) || fallback.title
  const description = text(node?.metaDescription) || fallback.description
  const image = text(node?.opengraphImage?.sourceUrl) || fallback.image
  const imageAlt = text(node?.opengraphImage?.altText) || fallback.imageAlt || title
  const path = fallback.path
  const card = text(node?.twitter?.card) === "summary" ? "summary" : "summary_large_image"
  const keywords = [text(node?.focusKeyphrase), ...text(node?.metaKeywords).split(",")]
    .map((item) => item.trim())
    .filter(Boolean)

  return {
    title,
    description,
    path,
    image,
    imageAlt,
    canonical: publicPath(text(node?.canonicalUrl), path),
    noIndex: text(node?.robotsIndex).toLowerCase() === "noindex",
    noFollow: text(node?.robotsFollow).toLowerCase() === "nofollow",
    keywords: [...new Set(keywords)],
    ogTitle: text(node?.opengraphTitle) || title,
    ogDescription: text(node?.opengraphDescription) || description,
    twitterTitle: text(node?.twitter?.title) || text(node?.opengraphTitle) || title,
    twitterDescription: text(node?.twitter?.description) || text(node?.opengraphDescription) || description,
    twitterImage: text(node?.twitter?.image) || image,
    twitterCard: card,
    schema: parseSchemaRaw(node?.schema?.raw),
  }
}

export const getGlobalSeoSchema = cache(async (): Promise<object | null> => {
  try {
    const data = await wpQuery<{ namasteSeoSettings?: { schema?: string | null } | null }>(`
      query GlobalSeoSchema {
        namasteSeoSettings { schema }
      }
    `)
    return parseSchemaRaw(data.namasteSeoSettings?.schema)
  } catch {
    return null
  }
})
