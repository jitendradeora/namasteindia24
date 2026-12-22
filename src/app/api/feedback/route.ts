import { createHash } from "node:crypto"
import { NextResponse } from "next/server"
import { isFeedbackToken, validateFeedback } from "@/lib/feedback"
import { rateLimit } from "@/lib/rate-limit"
import { verifyTurnstile } from "@/lib/turnstile"
import { loadFeedbackInvite, submitFeedbackThroughWordPress } from "@/lib/wordpress-feedback"

export const dynamic = "force-dynamic"

const windowMs = 10 * 60 * 1000
const requestLimit = 20

function clientAddress(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
  const address = forwarded || request.headers.get("x-real-ip")?.trim() || "unknown"
  return address.slice(0, 80)
}

function digest(value: string) {
  return createHash("sha256").update(value).digest("hex").slice(0, 16)
}

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token")?.trim() ?? ""
  if (!isFeedbackToken(token)) {
    return NextResponse.json({ error: "This feedback link is not valid." }, { status: 400 })
  }

  const address = clientAddress(request)
  if (!rateLimit(`feedback-invite:${digest(address)}`, requestLimit, windowMs)) {
    return NextResponse.json({ error: "Please wait a few minutes and try again." }, { status: 429 })
  }

  const invite = await loadFeedbackInvite(token)
  if (!invite.ok) {
    const message =
      invite.state === "used"
        ? "This questionnaire has already been submitted. Thank you."
        : invite.state === "expired"
          ? "This feedback link has expired."
          : "This feedback link is not valid."
    return NextResponse.json({ error: message, state: invite.state }, { status: invite.status === 503 ? 503 : 404 })
  }

  return NextResponse.json({ name: invite.name, email: invite.email })
}

export async function POST(request: Request) {
  const declaredLength = Number(request.headers.get("content-length") || 0)
  if (declaredLength > 16_000) {
    return NextResponse.json({ error: "Invalid request." }, { status: 413 })
  }

  let raw = ""
  try {
    raw = await request.text()
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }
  if (raw.length > 16_000) {
    return NextResponse.json({ error: "Invalid request." }, { status: 413 })
  }

  let payload: unknown
  try {
    payload = JSON.parse(raw)
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }

  const address = clientAddress(request)
  if (!rateLimit(`feedback-ip:${digest(address)}`, requestLimit, windowMs)) {
    return NextResponse.json({ error: "Please wait a few minutes and try again." }, { status: 429 })
  }

  const input = payload as Record<string, unknown>
  if (typeof input.company === "string" && input.company.trim()) {
    return NextResponse.json({ saved: true })
  }

  const turnstileToken = typeof input.turnstileToken === "string" ? input.turnstileToken.trim().slice(0, 2048) : ""
  try {
    const verified = await verifyTurnstile(turnstileToken, address)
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

  const result = validateFeedback(input)
  if (!result.feedback) {
    return NextResponse.json({ errors: result.errors, error: "Check the highlighted fields." }, { status: 400 })
  }

  const saved = await submitFeedbackThroughWordPress(result.feedback)
  if (!saved.ok) {
    if (saved.errors) {
      return NextResponse.json({ errors: saved.errors, error: "Check the highlighted fields." }, { status: 400 })
    }
    if (saved.used) {
      return NextResponse.json({ error: "This questionnaire has already been submitted. Thank you." }, { status: 409 })
    }
    return NextResponse.json(
      { error: saved.error || "We could not send the feedback. Please try again shortly." },
      { status: saved.status === 403 ? 403 : saved.status === 503 ? 503 : 502 },
    )
  }

  return NextResponse.json({ saved: true })
}
