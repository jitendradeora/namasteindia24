import { env } from "@/lib/env"

export const CATEGORY_ROUTES: Record<string, string> = {
  "india-tours": "/india-tour/",
  "nepal-tours": "/nepal-tour/",
}

export function categoryPath(slug: string) {
  return CATEGORY_ROUTES[slug] ?? "/"
}

export function tourPath(slug: string) {
  return `/${slug}/`
}

function cmsPathPrefix() {
  try {
    return new URL(env.wpGraphqlUrl).pathname.replace(/\/graphql\/?$/i, "")
  } catch {
    return ""
  }
}

function isInternalHost(hostname: string) {
  const host = hostname.toLowerCase()
  if (host === "localhost" || host === "127.0.0.1" || host.endsWith("namasteindia24.com")) {
    return true
  }
  try {
    return new URL(env.wpGraphqlUrl).hostname.toLowerCase() === host
  } catch {
    return false
  }
}

function withSlash(path: string) {
  if (!path || path === "/") return "/"
  return path.endsWith("/") ? path : `${path}/`
}

export function slugifyParam(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

function friendlySearch(path: string, search: string) {
  if (!search || !path.startsWith("/contact-us")) return search
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search)
  const type = params.get("type")
  if (type) {
    const slug = slugifyParam(type)
    if (slug) params.set("type", slug)
  }
  const interest = params.get("interest")
  if (interest) {
    const slug = slugifyParam(interest)
    if (slug) params.set("interest", slug)
  }
  const next = params.toString()
  return next ? `?${next}` : ""
}

/** Turn a WordPress menu or button URL into a frontend path. */
export function frontendHref(raw: string | null | undefined): string {
  const value = (raw ?? "").trim()
  if (!value || value === "#") return "/"
  if (value.startsWith("#")) return value

  let parsed: URL
  try {
    parsed = new URL(value, "http://localhost")
  } catch {
    return "/"
  }

  const category = parsed.searchParams.get("tour_category")
  if (category && CATEGORY_ROUTES[category]) return CATEGORY_ROUTES[category]

  if (/^https?:\/\//i.test(value) && !isInternalHost(parsed.hostname)) return value

  let path = parsed.pathname || "/"
  const prefix = cmsPathPrefix()
  if (prefix && (path === prefix || path.startsWith(`${prefix}/`))) {
    path = path.slice(prefix.length) || "/"
  }
  if (!path.startsWith("/")) path = `/${path}`

  const slashPath = withSlash(path)
  return `${slashPath}${friendlySearch(slashPath, parsed.search)}${parsed.hash}`
}
