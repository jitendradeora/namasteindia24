import { NextResponse, type NextRequest } from "next/server"
import { env } from "@/lib/env"

const STATIC_SLUGS = new Set([
  "about-me",
  "about-us",
  "blogs",
  "contact-us",
  "faq",
  "feedback",
  "india-tour",
  "nepal-tour",
  "our-gallery",
  "privacy-policy",
  "terms-and-conditions",
])

const CACHE_MS = 60_000
const lookupCache = new Map<string, { exists: boolean; at: number }>()

export const config = {
  matcher: ["/((?!_next/|api/|favicon.ico|.*\\..*).*)"],
}

function singleSlug(pathname: string) {
  const parts = pathname.split("/").filter(Boolean)
  if (parts.length !== 1) return null
  const slug = decodeURIComponent(parts[0]).toLowerCase()
  if (!/^[a-z0-9-]+$/.test(slug) || STATIC_SLUGS.has(slug)) return null
  return slug
}

async function publishedSlugExists(slug: string): Promise<boolean | null> {
  const cached = lookupCache.get(slug)
  if (cached && Date.now() - cached.at < CACHE_MS) return cached.exists

  let response: Response
  try {
    response = await fetch(env.wpGraphqlUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `query PublicSlug($slug: ID!) {
          tour(id: $slug, idType: SLUG) { slug }
          post(id: $slug, idType: SLUG) { slug }
        }`,
        variables: { slug },
      }),
      signal: AbortSignal.timeout(4000),
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : "network error"
    console.error(`Slug lookup failed for "${slug}": ${message}`)
    return null
  }

  if (!response.ok) {
    console.error(`Slug lookup for "${slug}" returned HTTP ${response.status}`)
    return null
  }

  let payload: {
    data?: { tour?: { slug?: string | null } | null; post?: { slug?: string | null } | null }
    errors?: { message?: string }[]
  }
  try {
    payload = await response.json()
  } catch {
    console.error(`Slug lookup for "${slug}" returned invalid JSON`)
    return null
  }

  if (payload.errors?.length) {
    console.error(`Slug lookup for "${slug}" was rejected`)
    return null
  }

  const exists = Boolean(payload.data?.tour?.slug || payload.data?.post?.slug)
  lookupCache.set(slug, { exists, at: Date.now() })
  return exists
}

export async function proxy(request: NextRequest) {
  if (request.method !== "GET" && request.method !== "HEAD") return NextResponse.next()

  const slug = singleSlug(request.nextUrl.pathname)
  if (!slug) return NextResponse.next()

  const exists = await publishedSlugExists(slug)
  if (exists !== false) return NextResponse.next()

  // A rewrite header is followed by the public proxy as HTTPS to localhost and
  // becomes a 500. Fetch the normal unmatched-route 404 and return its HTML.
  const port = process.env.PORT || "3000"
  try {
    const rendered = await fetch(`http://127.0.0.1:${port}/missing/nested/page/`, {
      headers: { accept: "text/html" },
      redirect: "manual",
      signal: AbortSignal.timeout(8000),
    })
    const html = await rendered.text()
    if (rendered.status !== 404 || !html.includes("<h1")) return NextResponse.next()
    return new NextResponse(request.method === "HEAD" ? null : html, {
      status: 404,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "private, no-cache, no-store, max-age=0, must-revalidate",
        "x-robots-tag": "noindex, nofollow",
      },
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : "network error"
    console.error(`404 render failed for "${slug}": ${message}`)
    return NextResponse.next()
  }
}
