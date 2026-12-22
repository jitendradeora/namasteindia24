"use client"

import { FormEvent, useEffect, useRef, useState } from "react"
import { publicLabel, pushToDataLayer, trackAttrs } from "@/lib/analytics"
import { withBasePath } from "@/lib/base-path"
import { DateRangeField } from "./DateRangeField"
import { TurnstileField } from "./TurnstileField"
import { ArrowRightIcon } from "./icons"
import { enquiryMaxDate, enquiryMinDate, isEnquiryDateValue } from "@/lib/travel-dates"

type Status = "idle" | "saving" | "saved" | "error"

function slugifyEnquiry(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

function readableInterest(value: string) {
  const trimmed = value.trim()
  if (!trimmed) return ""
  if (/\s/.test(trimmed) || !trimmed.includes("-")) return trimmed
  return trimmed
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")
}

function resolveEnquiryType(initialType: string, enquiryTypes: string[]) {
  if (enquiryTypes.includes(initialType)) return initialType
  const slug = slugifyEnquiry(initialType)
  if (slug) {
    const match = enquiryTypes.find((option) => slugifyEnquiry(option) === slug)
    if (match) return match
    if (slug === "tailor-made") {
      const tailor = enquiryTypes.find((option) => slugifyEnquiry(option) === "tailor-made-tour")
      if (tailor) return tailor
    }
  }
  return enquiryTypes[0] || ""
}

export function ContactForm({
  initialType = "",
  initialInterest = "",
  enquiryTypes,
  whatsapp,
}: {
  initialType?: string
  initialInterest?: string
  enquiryTypes: string[]
  whatsapp: string
}) {
  const [status, setStatus] = useState<Status>("idle")
  const [note, setNote] = useState("")
  const [turnstileToken, setTurnstileToken] = useState("")
  const [turnstileReset, setTurnstileReset] = useState(0)
  const [sent, setSent] = useState(false)
  const [whatsappText, setWhatsappText] = useState("")
  const thanksRef = useRef<HTMLDivElement>(null)
  const type = resolveEnquiryType(initialType, enquiryTypes)
  const interest = readableInterest(initialInterest)

  useEffect(() => {
    if (!sent) return

    // Delay slightly so the thank-you block is painted before scrolling (esp. mobile).
    const timer = window.setTimeout(() => {
      const thanks = thanksRef.current
      if (!thanks) return
      thanks.scrollIntoView({ behavior: "smooth", block: "center" })
      thanks.focus({ preventScroll: true })
    }, 50)

    return () => window.clearTimeout(timer)
  }, [sent])

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const fields = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      type: String(data.get("type") ?? "").trim(),
      interest: String(data.get("interest") ?? "").trim(),
      dates: String(data.get("dates") ?? "").trim(),
      travellers: String(data.get("travellers") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    }
    if (fields.dates && !isEnquiryDateValue(fields.dates)) {
      setStatus("error")
      setNote("Select the preferred travel dates from the calendar.")
      return
    }
    if (!turnstileToken) {
      setStatus("error")
      setNote("Confirm the security check before sending.")
      return
    }
    setStatus("saving")
    setNote("")

    try {
      const response = await fetch(withBasePath("/api/enquiry/"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "contact",
          page: window.location.pathname,
          company: String(data.get("company") ?? ""),
          turnstileToken,
          ...fields,
        }),
      })
      const result = (await response.json().catch(() => null)) as { error?: string } | null
      if (!response.ok) {
        setStatus("error")
        setNote(result?.error || "The enquiry could not be saved. Please try again.")
        setTurnstileToken("")
        setTurnstileReset((value) => value + 1)
        return
      }
    } catch {
      setStatus("error")
      setNote("The enquiry could not be saved. Please try again.")
      setTurnstileToken("")
      setTurnstileReset((value) => value + 1)
      return
    }

    const tourName =
      interest && fields.interest === interest ? publicLabel(interest, 120) : ""
    pushToDataLayer("generate_lead", {
      form_name: "contact_enquiry",
      form_location: "Contact page",
      button_name: "Send one enquiry",
      button_id: "contact-enquiry-submit",
      enquiry_type: publicLabel(fields.type, 80),
      tour_name: tourName,
    })

    const message = [
      "Hello Namaste India 24,",
      `My name is ${fields.name}.`,
      `Email: ${fields.email}.`,
      `Enquiry type: ${fields.type}.`,
      fields.interest ? `Journey: ${fields.interest}.` : "",
      fields.dates ? `Preferred dates: ${fields.dates}.` : "",
      fields.travellers ? `Travellers: ${fields.travellers}.` : "",
      fields.message ? `Message: ${fields.message}` : "",
    ]
      .filter(Boolean)
      .join("\n")
    form.reset()
    setTurnstileToken("")
    setTurnstileReset((value) => value + 1)
    setWhatsappText(message)
    setStatus("saved")
    setSent(true)
  }

  if (sent) {
    return (
      <div
        className="enquiry-thanks"
        role="status"
        aria-live="polite"
        tabIndex={-1}
        ref={thanksRef}
      >
        <p className="eyebrow">Enquiry received</p>
        <h3>Thank you for reaching us</h3>
        <p>Our team will connect with you soon.</p>
        {whatsapp ? (
          <a
            className="button"
            href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappText)}`}
            target="_blank"
            rel="noopener noreferrer"
            {...trackAttrs({
              event: "whatsapp_click",
              buttonName: "Continue on WhatsApp",
              buttonId: "contact-whatsapp",
              buttonLocation: "Contact form",
            })}
          >
            Continue on WhatsApp <ArrowRightIcon size={16} />
          </a>
        ) : null}
        <button
          className="button button-quiet"
          type="button"
          onClick={() => setSent(false)}
          {...trackAttrs({
            buttonName: "Send another enquiry",
            buttonId: "contact-another",
            buttonLocation: "Contact form",
          })}
        >
          Send another enquiry
        </button>
      </div>
    )
  }

  const isSending = status === "saving"

  return (
    <form onSubmit={submit} aria-label="Tour enquiry" aria-busy={isSending}>
      <label>
        Enquiry type
        <select name="type" defaultValue={type}>
          {enquiryTypes.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
      <label>
        Your name
        <input name="name" required autoComplete="name" placeholder="How should we address you?" />
      </label>
      <label>
        Your email
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
        />
      </label>
      <label>
        Journey of interest (optional)
        <input name="interest" defaultValue={interest} placeholder="Tour name or destination" />
      </label>
      <label>
        Preferred travel dates (optional)
        <DateRangeField
          minDate={enquiryMinDate()}
          maxDate={enquiryMaxDate()}
          placeholder="Select dates"
        />
      </label>
      <label>
        Number of travellers (optional)
        <input name="travellers" type="number" min="1" max="99" inputMode="numeric" placeholder="How many people?" />
      </label>
      <label>
        What are you imagining?
        <textarea name="message" rows={5} placeholder="Dates, group size, interests..." />
      </label>
      <input className="hp-field" tabIndex={-1} autoComplete="off" name="company" aria-hidden="true" />
      <TurnstileField resetKey={turnstileReset} onToken={setTurnstileToken} />
      <button className="button" type="submit" disabled={isSending}>
        {isSending ? (
          <>
            <span className="button-spinner" aria-hidden="true" />
            Sending...
          </>
        ) : (
          <>
            Send one enquiry <ArrowRightIcon size={16} />
          </>
        )}
      </button>
      {note ? (
        <p className="form-note" role="status">
          {note}
        </p>
      ) : null}
    </form>
  )
}
