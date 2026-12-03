import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"
import { getJournalPage } from "@/lib/wp/pages"
import { getTourSlugs } from "@/lib/wp/tours"

type Entry = {
  path: string
  priority: number
  changeFrequency: "weekly" | "monthly" | "yearly"
  lastModified?: Date
}

export const revalidate = 60

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const updated = new Date()
  const [slugs, journal] = await Promise.all([
    getTourSlugs().catch(() => []),
    getJournalPage().catch(() => null),
  ])
  const entries: Entry[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/india-tour/", priority: 0.9, changeFrequency: "weekly" },
    { path: "/nepal-tour/", priority: 0.9, changeFrequency: "weekly" },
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
    })),
    ...(journal?.entries.map((entry) => ({
      path: `/${entry.slug}/`,
      priority: 0.6,
      changeFrequency: "monthly" as const,
      lastModified: entry.date ? new Date(entry.date) : undefined,
    })) ?? []),
  ]

  return entries.map((entry) => ({
    url: new URL(entry.path, SITE_URL).toString(),
    lastModified: entry.lastModified ?? updated,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }))
}
