import { env } from "@/lib/env"
import type { FeedbackFields } from "@/lib/feedback"

function secretHeaders() {
  if (!env.enquiriesSecret) return null
  return {
    "Content-Type": "application/json",
    "X-Namaste-Enquiries-Key": env.enquiriesSecret,
  }
}

export async function loadFeedbackInvite(token: string) {
  const headers = secretHeaders()
  if (!headers) return { ok: false as const, status: 503, state: "unavailable" as const }

  let response: Response
  try {
    response = await fetch(
      `${env.feedbackInviteUrl}?token=${encodeURIComponent(token)}`,
      { headers, cache: "no-store" },
    )
  } catch {
    return { ok: false as const, status: 502, state: "unavailable" as const }
  }

  let body: { name?: string; email?: string; data?: { state?: string } } = {}
  try {
    body = (await response.json()) as typeof body
  } catch {
    body = {}
  }

  if (!response.ok) {
    const state = body.data?.state === "used" || body.data?.state === "expired" ? body.data.state : "invalid"
    return { ok: false as const, status: response.status, state }
  }

  return {
    ok: true as const,
    name: typeof body.name === "string" ? body.name : "",
    email: typeof body.email === "string" ? body.email : "",
  }
}

export async function submitFeedbackThroughWordPress(feedback: FeedbackFields, company = "") {
  const headers = secretHeaders()
  if (!headers) return { ok: false as const, status: 503, error: "" }

  let response: Response
  try {
    response = await fetch(env.feedbackUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({ ...feedback, company }),
      cache: "no-store",
    })
  } catch {
    return { ok: false as const, status: 502, error: "" }
  }

  let body: { error?: string; message?: string; data?: { fields?: Record<string, string> }; code?: string } = {}
  try {
    body = (await response.json()) as typeof body
  } catch {
    body = {}
  }

  if (response.ok) return { ok: true as const, status: response.status }

  const fields = body.data?.fields
  return {
    ok: false as const,
    status: response.status,
    error: body.message || body.error || "",
    errors: fields && Object.keys(fields).length > 0 ? fields : undefined,
    used: response.status === 409,
  }
}
