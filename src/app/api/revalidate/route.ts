import { revalidatePath } from "next/cache"
import { NextResponse } from "next/server"

const publicPaths = [
  "/",
  "/india-tour/",
  "/nepal-tour/",
  "/about-us/",
  "/about-me/",
  "/our-gallery/",
  "/contact-us/",
  "/blogs/",
  "/faq/",
  "/terms-and-conditions/",
  "/privacy-policy/",
  "/sitemap.xml",
  "/robots.txt",
]

function authorized(request: Request) {
  const secret = process.env.NAMASTE_REVALIDATE_SECRET?.trim() ?? ""
  if (!secret) return false
  const header = request.headers.get("x-revalidate-secret")?.trim() ?? ""
  return header.length > 0 && header === secret
}

export async function POST(request: Request) {
  if (!authorized(request)) {
    return NextResponse.json({ revalidated: false }, { status: 401 })
  }

  for (const path of publicPaths) {
    revalidatePath(path)
  }
  revalidatePath("/[slug]", "page")
  revalidatePath("/", "layout")

  return NextResponse.json({ revalidated: true, at: Date.now() })
}
