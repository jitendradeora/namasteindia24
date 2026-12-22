function graphqlUrl() {
  const configured = process.env.WP_GRAPHQL_URL?.trim()
  if (configured) return configured.replace(/\/$/, "")
  return "http://localhost/namasteindia24/cms/graphql"
}

export const env = {
  wpGraphqlUrl: graphqlUrl(),
  enquiriesUrl: graphqlUrl().replace(/\/graphql\/?$/i, "/wp-json/namaste/v1/enquiries"),
  feedbackInviteUrl: graphqlUrl().replace(/\/graphql\/?$/i, "/wp-json/namaste/v1/feedback-invite"),
  feedbackUrl: graphqlUrl().replace(/\/graphql\/?$/i, "/wp-json/namaste/v1/feedback"),
  enquiriesSecret: process.env.WP_ENQUIRIES_SECRET?.trim() ?? "",
  turnstileSiteKey: process.env.CLOUDFLARE_TURNSTILE_SITE_KEY?.trim() ?? "",
}

export const contentRevalidate = 60
