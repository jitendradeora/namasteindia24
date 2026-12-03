import { contentRevalidate, env } from "@/lib/env"

type GraphQlError = { message?: string }
type GraphQlResponse<T> = { data?: T; errors?: GraphQlError[] }

export async function wpQuery<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  let response: Response
  try {
    response = await fetch(env.wpGraphqlUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, variables }),
      next: { revalidate: contentRevalidate },
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : "network error"
    throw new Error(`WordPress GraphQL is unreachable: ${message}`)
  }

  if (!response.ok) {
    throw new Error(`WordPress GraphQL responded with status ${response.status}`)
  }

  const payload = (await response.json()) as GraphQlResponse<T>
  if (payload.errors?.length) {
    const message = payload.errors
      .map((error) => error.message)
      .filter(Boolean)
      .join("; ")
    throw new Error(`WordPress GraphQL: ${message || "invalid request"}`)
  }
  if (!payload.data) {
    throw new Error("WordPress GraphQL returned no data")
  }
  return payload.data
}
