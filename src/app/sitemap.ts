import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"
import { wpQuery } from "@/lib/wp/client"
import { getJournalPage } from "@/lib/wp/pages"
import { getTourSlugs } from "@/lib/wp/tours"

type Entry = {
  path: string
  priority: number
  changeFrequency: "weekly" | "monthly" | "yearly"
  lastModified?: Date
}

type Dated = { slug?: string | null; modifiedGmt?: string | null }
type DatedTour = Dated & { tourCategories?: { nodes?: { slug?: string | null }[] | null } | null }

const pagePaths: Record<string, string> = {
  home: "/",
  "about-us": "/about-us/",
  "about-me": "/about-me/",
  "our-gallery": "/our-gallery/",
  "contact-us": "/contact-us/",
  blogs: "/blogs/",
  faq: "/faq/",
  "terms-and-conditions": "/terms-and-conditions/",
  "privacy-policy": "/privacy-policy/",
}

function modifiedDate(value: string | null | undefined) {
  if (!value) return undefined
  const normalized = /(?:Z|[+-]\d{2}:?\d{2})$/.test(value) ? value : `${value}Z`
  const date = new Date(normalized)
  return Number.isNaN(date.getTime()) ? undefined : date
}

function latest(dates: Array<Date | undefined>) {
  const valid = dates.filter((date): date is Date => date instanceof Date)
  if (valid.length === 0) return undefined
  return new Date(Math.max(...valid.map((date) => date.getTime())))
}

export const revalidate = 60

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [slugs, journal, dates] = await Promise.all([
    getTourSlugs().catch(() => []),
    getJournalPage().catch(() => null),
    wpQuery<{
      pages?: { nodes?: Dated[] | null } | null
      tours?: { nodes?: DatedTour[] | null } | null
      posts?: { nodes?: Dated[] | null } | null
    }>(`
      query SitemapDates {
        pages(first: 50, where: { status: PUBLISH }) { nodes { slug modifiedGmt } }
        tours(first: 50) { nodes { slug modifiedGmt tourCategories { nodes { slug } } } }
        posts(first: 20, where: { status: PUBLISH }) { nodes { slug modifiedGmt } }
      }
    `).catch(() => null),
  ])

  const pageModified = new Map<string, Date>()
  for (const page of dates?.pages?.nodes ?? []) {
    const path = pagePaths[page.slug ?? ""]
    const date = modifiedDate(page.modifiedGmt)
    if (path && date) pageModified.set(path, date)
  }
  const tourModified = new Map<string, Date>()
  const categoryModified = new Map<string, Date>()
  for (const tour of dates?.tours?.nodes ?? []) {
    const date = modifiedDate(tour.modifiedGmt)
    if (!tour.slug || !date) continue
    tourModified.set(tour.slug, date)
    for (const category of tour.tourCategories?.nodes ?? []) {
      const slug = category?.slug
      if (!slug) continue
      const previous = categoryModified.get(slug)
      if (!previous || date > previous) categoryModified.set(slug, date)
    }
  }
  const postModified = new Map<string, Date>()
  for (const post of dates?.posts?.nodes ?? []) {
    const date = modifiedDate(post.modifiedGmt)
    if (post.slug && date) postModified.set(post.slug, date)
  }

  const entries: Entry[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/india-tour/", priority: 0.9, changeFrequency: "weekly", lastModified: categoryModified.get("india-tours") },
    { path: "/nepal-tour/", priority: 0.9, changeFrequency: "weekly", lastModified: categoryModified.get("nepal-tours") },
    { path: "/about-us/", priority: 0.7, changeFrequency: "monthly" },
    { path: "/about-me/", priority: 0.6, changeFrequency: "monthly" },
    { path: "/our-gallery/", priority: 0.6, changeFrequency: "monthly" },
    { path: "/contact-us/", priority: 0.8, changeFrequency: "monthly" },
    { path: "/blogs/", priority: 0.7, changeFrequency: "weekly" },
    { path: "/faq/", priority: 0.5, changeFrequency: "monthly" },
    { path: "/terms-and-conditions/", priority: 0.3, changeFrequency: "yearly" },
    { path: "/privacy-policy/", priority: 0.3, changeFrequency: "yearly" },
    ...slugs.map((slug) => ({
      path: `/${slug}/`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
      lastModified: tourModified.get(slug),
    })),
    ...(journal?.entries.map((entry) => ({
      path: `/${entry.slug}/`,
      priority: 0.6,
      changeFrequency: "monthly" as const,
      lastModified: postModified.get(entry.slug) ?? modifiedDate(entry.date),
    })) ?? []),
  ]

  return entries.map((entry) => ({
    url: new URL(entry.path, SITE_URL).toString(),
    lastModified: entry.lastModified ?? pageModified.get(entry.path),
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }))
}
