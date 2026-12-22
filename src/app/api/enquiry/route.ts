import { NextResponse } from "next/server"
import { subscribeNewsletter } from "@/lib/brevo"
import { env } from "@/lib/env"
import { verifyTurnstile } from "@/lib/turnstile"
import { isEnquiryDateValue } from "@/lib/travel-dates"

type EnquiryBody = {
  source?: unknown
  name?: unknown
  email?: unknown
  type?: unknown
  interest?: unknown
  dates?: unknown
  travellers?: unknown
  message?: unknown
  page?: unknown
  company?: unknown
  turnstileToken?: unknown
}

function text(value: unknown, max: number) {
  return String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max)
}

function clientAddress(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
  return (forwarded || request.headers.get("x-real-ip")?.trim() || "").slice(0, 80)
}

const recentAttempts = new Map<string, number[]>()

function tooManyAttempts(address: string) {
  const now = Date.now()
  const key = address || "unknown"
  const stamps = (recentAttempts.get(key) ?? []).filter((stamp) => now - stamp < 60_000)
  if (stamps.length >= 8) {
    recentAttempts.set(key, stamps)
    return true
  }
  stamps.push(now)
  recentAttempts.set(key, stamps)
  if (recentAttempts.size > 5000) {
    const oldest = recentAttempts.keys().next().value
    if (oldest) recentAttempts.delete(oldest)
  }
  return false
}

function validEmail(value: string) {
  return value.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export async function GET() {
  return NextResponse.json({ siteKey: env.turnstileSiteKey })
}

export async function POST(request: Request) {
  if (!env.enquiriesSecret) {
    return NextResponse.json({ error: "Enquiries are not configured." }, { status: 503 })
  }

  const declaredLength = Number(request.headers.get("content-length") || "0")
  if (Number.isFinite(declaredLength) && declaredLength > 32_768) {
    return NextResponse.json({ error: "The enquiry is too large." }, { status: 413 })
  }

  if (tooManyAttempts(clientAddress(request))) {
    return NextResponse.json({ error: "Too many enquiries. Please try again later." }, { status: 429 })
  }

  let body: EnquiryBody
  try {
    const raw = await request.text()
    if (raw.length > 32_768) {
      return NextResponse.json({ error: "The enquiry is too large." }, { status: 413 })
    }
    body = JSON.parse(raw) as EnquiryBody
  } catch {
    return NextResponse.json({ error: "Send the enquiry as JSON." }, { status: 400 })
  }

  if (text(body.company, 80)) {
    return NextResponse.json({ ok: true })
  }

  const source = text(body.source, 20)
  if (source !== "contact" && source !== "newsletter") {
    return NextResponse.json({ error: "Unknown enquiry." }, { status: 400 })
  }

  const token = text(body.turnstileToken, 2048)
  try {
    const verified = await verifyTurnstile(token, clientAddress(request))
    if (!verified.ok) {
      return NextResponse.json(
        {
          error:
            verified.reason === "missing"
              ? "The security check is not configured yet."
              : "Confirm the security check and send again.",
        },
        { status: verified.reason === "missing" ? 503 : 400 },
      )
    }
  } catch {
    return NextResponse.json({ error: "The security check could not be completed." }, { status: 502 })
  }

  const payload = {
    source,
    name: text(body.name, 80),
    email: text(body.email, 120),
    type: text(body.type, 80),
    interest: text(body.interest, 160),
    dates: text(body.dates, 80),
    travellers: text(body.travellers, 3),
    message: text(body.message, 4000),
    page: text(body.page, 180),
    company: "",
  }

  if (!validEmail(payload.email)) {
    return NextResponse.json({ error: "Enter a valid email." }, { status: 400 })
  }

  let response: Response
  try {
    response = await fetch(env.enquiriesUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Namaste-Enquiries-Key": env.enquiriesSecret,
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    })
  } catch {
    return NextResponse.json({ error: "WordPress could not be reached." }, { status: 502 })
  }

  const result = (await response.json().catch(() => null)) as { message?: string } | null
  if (!response.ok) {
    return NextResponse.json(
      { error: result?.message || "The enquiry could not be saved." },
      { status: response.status },
    )
  }

  if (source === "newsletter") {
    const subscribed = await subscribeNewsletter(payload.email)
    if (!subscribed.ok) {
      return NextResponse.json(
        { error: "The subscription could not be added to the newsletter list." },
        { status: subscribed.status },
      )
    }
  }

  return NextResponse.json({ ok: true })
}
