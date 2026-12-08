/**
 * Pushes analytics events to Google Tag Manager via window.dataLayer.
 * GTM (already on the site) maps these events to GA4. This module does not
 * load tags, and it never throws into the page if dataLayer is unavailable.
 */

export const ANALYTICS_PARAMS = [
  "button_name",
  "button_id",
  "button_location",
  "page_path",
  "page_title",
  "page_location",
  "form_name",
  "form_location",
  "tour_name",
  "enquiry_type",
  "social_network",
] as const

export type AnalyticsParam = (typeof ANALYTICS_PARAMS)[number]

export type AnalyticsParams = Partial<Record<AnalyticsParam, string>>

type DataLayerPayload = { event: string } & Record<AnalyticsParam, string | null>

declare global {
  interface Window {
    dataLayer?: DataLayerPayload[]
  }
}

const EMAIL_PATTERN = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i
const PHONE_PATTERN = /(?:\+|00)?\d[\d\s().-]{6,}\d/

/** Drop values that look like an email address or a phone number. */
export function publicLabel(value: string | undefined, max = 120) {
  const text = (value ?? "").replace(/\s+/g, " ").trim()
  if (!text) return ""
  if (EMAIL_PATTERN.test(text) || PHONE_PATTERN.test(text)) return ""
  return text.slice(0, max)
}

export function currentPagePath() {
  if (typeof window === "undefined") return ""
  const path = window.location.pathname || "/"
  return publicLabel(path, 300) || "/"
}

export function currentPageLocation() {
  if (typeof window === "undefined") return ""
  return `${window.location.origin}${currentPagePath()}`
}

export function trackId(prefix: string, value: string) {
  const slug = value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
  return `${prefix}-${slug || "item"}`
}

export function trackIdFromHref(prefix: string, href: string) {
  const path = href.split(/[?#]/)[0] || "/"
  if (path === "/" || path === "") return `${prefix}-home`
  return trackId(prefix, path)
}

export type TrackFields = {
  event?: string
  buttonName: string
  buttonId: string
  buttonLocation: string
  tourName?: string
  formName?: string
  formLocation?: string
}

export function trackAttrs(fields: TrackFields) {
  const buttonName = publicLabel(fields.buttonName)
  const attrs: Record<string, string> = {
    "data-track": fields.event || "button_click",
    "data-button-id": fields.buttonId,
    "data-button-location": fields.buttonLocation,
  }
  if (buttonName) attrs["data-button-name"] = buttonName
  const tourName = publicLabel(fields.tourName)
  if (tourName) attrs["data-tour-name"] = tourName
  const formName = publicLabel(fields.formName)
  if (formName) attrs["data-form-name"] = formName
  const formLocation = publicLabel(fields.formLocation)
  if (formLocation) attrs["data-form-location"] = formLocation
  return attrs
}

let firstPageKey: string | null = null
let lastPageKey: string | null = null

/**
 * Decides whether a route change should emit page_view.
 * The first view in the tab is skipped because the GTM container already
 * records the full page load. Later client-side navigations emit once.
 */
export function registerPageView(pathKey: string): "initial" | "duplicate" | "navigate" {
  if (lastPageKey === pathKey) return "duplicate"
  const initial = firstPageKey === null
  firstPageKey = firstPageKey ?? pathKey
  lastPageKey = pathKey
  return initial ? "initial" : "navigate"
}

/** Test-only reset so page-view dedupe can be checked in isolation. */
export function resetPageViewRegistry() {
  firstPageKey = null
  lastPageKey = null
}

export function pushToDataLayer(eventName: string, params: AnalyticsParams = {}) {
  if (typeof window === "undefined" || !eventName) return
  try {
    const dataLayer = window.dataLayer
    window.dataLayer = Array.isArray(dataLayer) ? dataLayer : []

    const socialNetwork =
      eventName === "social_click" ? publicLabel(params.social_network || params.button_name, 40) : ""

    const payload = {} as DataLayerPayload
    payload.event = eventName
    for (const key of ANALYTICS_PARAMS) payload[key] = null

    payload.page_path = currentPagePath()
    payload.page_location = currentPageLocation()

    const cleaned: AnalyticsParams = { ...params }
    if (socialNetwork) cleaned.social_network = socialNetwork
    for (const key of ANALYTICS_PARAMS) {
      if (key === "page_path" || key === "page_location") continue
      const value = publicLabel(cleaned[key], key === "page_title" ? 180 : 120)
      if (value) payload[key] = value
    }

    window.dataLayer.push(payload)
  } catch {
    // Tracking must not affect the control the visitor just used.
  }
}
