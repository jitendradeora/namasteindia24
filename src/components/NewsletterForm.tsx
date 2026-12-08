"use client"

import { FormEvent, useState } from "react"
import { ArrowRightIcon } from "@/components/icons"
import { TurnstileField } from "@/components/TurnstileField"
import { pushToDataLayer } from "@/lib/analytics"
import { withBasePath } from "@/lib/base-path"

type Status = "idle" | "saving" | "saved" | "error"

export function NewsletterForm({
  eyebrow,
  heading,
  copy,
  whatsapp,
}: {
  eyebrow: string
  heading: string
  copy: string
  whatsapp: string
}) {
  const [status, setStatus] = useState<Status>("idle")
  const [note, setNote] = useState("")
  const [turnstileToken, setTurnstileToken] = useState("")
  const [turnstileReset, setTurnstileReset] = useState(0)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const email = String(new FormData(form).get("email") ?? "").trim()
    if (!turnstileToken) {
      setStatus("error")
      setNote("Confirm the security check before subscribing.")
      return
    }
    setStatus("saving")
    setNote("")

    try {
      const response = await fetch(withBasePath("/api/enquiry/"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "newsletter",
          email,
          page: window.location.pathname,
          company: String(new FormData(form).get("company") ?? ""),
          turnstileToken,
        }),
      })
      const result = (await response.json().catch(() => null)) as { error?: string } | null
      if (!response.ok) {
        setStatus("error")
        setNote(result?.error || "The subscription could not be saved. Please try again.")
        setTurnstileToken("")
        setTurnstileReset((value) => value + 1)
        return
      }
    } catch {
      setStatus("error")
      setNote("The subscription could not be saved. Please try again.")
      setTurnstileToken("")
      setTurnstileReset((value) => value + 1)
      return
    }

    if (whatsapp) {
      const message = ["Hello Namaste India 24,", "Please add me to the newsletter.", `Email: ${email}`].join("\n")
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer")
      pushToDataLayer("whatsapp_click", {
        button_name: "Newsletter WhatsApp",
        button_id: "newsletter-whatsapp",
        button_location: "Homepage newsletter",
      })
    }
    pushToDataLayer("generate_lead", {
      form_name: "newsletter",
      form_location: "Homepage newsletter",
      button_name: "Subscribe",
      button_id: "newsletter-submit",
    })
    setStatus("saved")
    setNote("You are on the newsletter list. The team also has your subscription.")
    form.reset()
    setTurnstileToken("")
    setTurnstileReset((value) => value + 1)
  }

  return (
    <section className="newsletter">
      <div className="container">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2>{heading}</h2>
          <p>{copy}</p>
        </div>
        <form onSubmit={submit} aria-label="Newsletter">
          <label htmlFor="newsletter-email">Email address</label>
          <div className="newsletter-row">
            <input
              id="newsletter-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
            />
            <button className="button" type="submit" disabled={status === "saving"}>
              {status === "saving" ? "Saving…" : "Subscribe"} <ArrowRightIcon size={16} />
            </button>
          </div>
          <TurnstileField resetKey={turnstileReset} onToken={setTurnstileToken} />
          <input className="hp-field" tabIndex={-1} autoComplete="off" name="company" aria-hidden="true" />
          {note ? (
            <p className="form-note" role="status">
              {note}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  )
}
