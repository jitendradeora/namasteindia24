"use client"

import { useEffect, useRef } from "react"
import { usePathname, useSearchParams } from "next/navigation"
import { publicLabel, pushToDataLayer, registerPageView, trackId } from "@/lib/analytics"

const CONTENT_ROOTS = ".article-content a, .prose a"

function pageKey(pathname: string, search: string) {
  return search ? `${pathname}?${search}` : pathname
}

function classifyContentLink(anchor: HTMLAnchorElement) {
  const href = anchor.getAttribute("href") || ""
  const inContent = anchor.matches(CONTENT_ROOTS)
  let event = ""
  let fallbackName = "Link"

  if (href.startsWith("tel:")) {
    event = "phone_click"
    fallbackName = "Call us"
  } else if (href.startsWith("mailto:")) {
    event = "email_click"
    fallbackName = "Email us"
  } else if (/wa\.me|whatsapp\.com/i.test(href)) {
    event = "whatsapp_click"
    fallbackName = "WhatsApp"
  } else if (/facebook\.com|instagram\.com|pinterest\.com|youtube\.com|youtu\.be/i.test(href)) {
    event = "social_click"
    fallbackName = "Social"
  } else if (inContent) {
    event = "button_click"
  }

  const contactEvent = event === "phone_click" || event === "email_click" || event === "whatsapp_click" || event === "social_click"
  if (!event || (!inContent && !contactEvent)) return null

  const location = anchor.closest(".article-content")
    ? "Article content"
    : anchor.closest(".prose")
      ? "Legal content"
      : "Page content"
  const visible = publicLabel(anchor.getAttribute("aria-label") || anchor.textContent || "", 120)
  let idSource = event
  if (event === "button_click" || event === "social_click") {
    try {
      const url = new URL(href, window.location.origin)
      idSource = `${event}-${url.hostname}${url.pathname}`
    } catch {
      idSource = event
    }
  }

  return {
    event,
    button_name: visible || fallbackName,
    button_id: trackId("content", `${event}-${idSource}`),
    button_location: location,
  }
}

function trackClick(event: MouseEvent) {
  if (event.type === "click" && event.button !== 0) return
  if (event.type === "auxclick" && event.button !== 1) return
  const target = event.target
  if (!(target instanceof Element)) return

  const marked = target.closest<HTMLElement>("[data-track]")
  if (marked) {
    const name = marked.dataset.track
    if (!name) return
    pushToDataLayer(name, {
      button_name: marked.dataset.buttonName,
      button_id: marked.dataset.buttonId,
      button_location: marked.dataset.buttonLocation,
      tour_name: marked.dataset.tourName,
      form_name: marked.dataset.formName,
      form_location: marked.dataset.formLocation,
    })
    return
  }

  const anchor = target.closest("a")
  if (!anchor) return
  const content = classifyContentLink(anchor)
  if (!content) return
  pushToDataLayer(content.event, content)
}

export function AnalyticsListener() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const latestPageKey = useRef("")
  const titleObserver = useRef<MutationObserver | null>(null)
  const titleTimer = useRef(0)

  useEffect(() => {
    document.addEventListener("click", trackClick, true)
    document.addEventListener("auxclick", trackClick, true)
    return () => {
      document.removeEventListener("click", trackClick, true)
      document.removeEventListener("auxclick", trackClick, true)
    }
  }, [])

  useEffect(() => {
    const key = pageKey(pathname, searchParams.toString())
    if (registerPageView(key) !== "navigate") return

    latestPageKey.current = key
    titleObserver.current?.disconnect()
    window.clearTimeout(titleTimer.current)

    const send = (force: boolean) => {
      if (latestPageKey.current !== key) return
      if (!force && !document.title) return
      latestPageKey.current = ""
      titleObserver.current?.disconnect()
      window.clearTimeout(titleTimer.current)
      pushToDataLayer("page_view", { page_title: document.title })
    }

    const titleEl = document.querySelector("title")
    if (titleEl) {
      const observer = new MutationObserver(() => send(false))
      observer.observe(titleEl, { childList: true, subtree: true, characterData: true })
      titleObserver.current = observer
    }
    titleTimer.current = window.setTimeout(() => send(true), 800)
  }, [pathname, searchParams])

  return null
}
