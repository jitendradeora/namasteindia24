export function JsonLd({ data }: { data: object | null | undefined }) {
  if (!data) return null
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  )
}

/** Prefer WordPress `namasteSeo.schema.raw`; fall back to locally built JSON-LD. */
export function PageSchema({
  schema,
  fallback,
}: {
  schema?: object | null
  fallback?: object | null
}) {
  return <JsonLd data={schema || fallback || null} />
}
