import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"
import { wpQuery } from "@/lib/wp/client"

export const revalidate = 60

type Rule = {
  userAgent: string
  allow?: string | string[]
  disallow?: string | string[]
}

function rulesFromText(text: string): Rule[] {
  const groups: { userAgent: string; allow: string[]; disallow: string[] }[] = []
  let current: { userAgent: string; allow: string[]; disallow: string[] } | null = null

  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith("#")) continue
    const separator = trimmed.indexOf(":")
    if (separator < 0) continue
    const key = trimmed.slice(0, separator).trim().toLowerCase()
    const value = trimmed.slice(separator + 1).trim()
    if (key === "user-agent") {
      current = { userAgent: value || "*", allow: [], disallow: [] }
      groups.push(current)
      continue
    }
    if (!current || !value) continue
    if (key === "allow") current.allow.push(value)
    if (key === "disallow") current.disallow.push(value)
  }

  return groups.map((group) => ({
    userAgent: group.userAgent,
    ...(group.allow.length > 0 ? { allow: group.allow } : {}),
    ...(group.disallow.length > 0 ? { disallow: group.disallow } : {}),
  }))
}

export default async function robots(): Promise<MetadataRoute.Robots> {
  const fallback: MetadataRoute.Robots = {
    rules: { userAgent: "*", allow: "/", disallow: ["/feedback", "/feedback/"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
  try {
    const data = await wpQuery<{ namasteSeoSettings?: { robotsTxt?: string | null } | null }>(`
      query SeoRobots {
        namasteSeoSettings { robotsTxt }
      }
    `)
    const rules = rulesFromText(data.namasteSeoSettings?.robotsTxt ?? "")
    if (rules.length === 0) {
      return {
        ...fallback,
        rules: { userAgent: "*", allow: "/", disallow: ["/feedback", "/feedback/"] },
      }
    }
    const withFeedback = rules.map((rule) => {
      const existing = Array.isArray(rule.disallow) ? rule.disallow : rule.disallow ? [rule.disallow] : []
      const disallow = [...existing]
      if (!disallow.includes("/feedback") && !disallow.includes("/feedback/")) {
        disallow.push("/feedback/")
      }
      return { ...rule, disallow }
    })
    return { rules: withFeedback, sitemap: `${SITE_URL}/sitemap.xml`, host: SITE_URL }
  } catch {
    return fallback
  }
}
