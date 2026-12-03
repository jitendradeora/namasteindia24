const endpoint = "https://api.brevo.com/v3/contacts"

export async function subscribeNewsletter(email: string) {
  const apiKey = process.env.BREVO_API_KEY?.trim()
  if (!apiKey) return { ok: false as const, status: 503 }

  const listId = Number(process.env.BREVO_LIST_ID?.trim() || "")
  const payload: { email: string; updateEnabled: boolean; listIds?: number[] } = {
    email,
    updateEnabled: true,
  }
  if (Number.isInteger(listId) && listId > 0) payload.listIds = [listId]

  let response: Response
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    })
  } catch {
    return { ok: false as const, status: 502 }
  }

  if (response.ok || response.status === 204) return { ok: true as const, status: response.status }

  const body = (await response.json().catch(() => null)) as { code?: string } | null
  if (response.status === 400 && body?.code === "duplicate_parameter") {
    return { ok: true as const, status: response.status }
  }
  return { ok: false as const, status: response.status >= 400 ? response.status : 502 }
}
