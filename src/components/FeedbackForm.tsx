"use client"

import { useEffect, useRef, useState } from "react"
import { DateRangeField } from "./DateRangeField"
import { TurnstileField } from "./TurnstileField"
import { ArrowRightIcon } from "./icons"
import { withBasePath } from "@/lib/base-path"
import { feedbackQuestions, feedbackRatings, validateFeedback } from "@/lib/feedback"
import { feedbackMaxDate, feedbackMinDate } from "@/lib/travel-dates"

type InviteState = "loading" | "ready" | "invalid" | "used" | "expired" | "missing"

function FeedbackThanks() {
  const thanksRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      thanksRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
      thanksRef.current?.focus({ preventScroll: true })
    }, 50)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div className="enquiry-thanks" role="status" aria-live="polite" tabIndex={-1} ref={thanksRef}>
      <p className="eyebrow">Feedback received</p>
      <h3>Thank you for travelling with Namaste India 24</h3>
      <p>We hope to welcome you again. Your opinion helps us improve every journey.</p>
    </div>
  )
}

export function FeedbackForm({ token }: { token: string }) {
  const [invite, setInvite] = useState<InviteState>(token ? "loading" : "missing")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState("")
  const [pending, setPending] = useState(false)
  const [saved, setSaved] = useState(false)
  const [turnstileToken, setTurnstileToken] = useState("")
  const [turnstileReset, setTurnstileReset] = useState(0)

  useEffect(() => {
    if (!token) {
      setInvite("missing")
      return
    }
    let cancelled = false
    async function load() {
      try {
        const response = await fetch(withBasePath(`/api/feedback/?token=${encodeURIComponent(token)}`), {
          cache: "no-store",
        })
        const payload = (await response.json()) as {
          name?: string
          email?: string
          error?: string
          state?: string
        }
        if (cancelled) return
        if (!response.ok) {
          setInvite(payload.state === "used" || payload.state === "expired" ? payload.state : "invalid")
          setFormError(payload.error || "This feedback link is not valid.")
          return
        }
        setName(payload.name ?? "")
        setEmail(payload.email ?? "")
        setInvite("ready")
      } catch {
        if (!cancelled) {
          setInvite("invalid")
          setFormError("We could not open the questionnaire. Please try again shortly.")
        }
      }
    }
    void load()
    return () => {
      cancelled = true
    }
  }, [token])

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending || invite !== "ready") return
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const checked = validateFeedback({ ...data, token })
    if (!checked.feedback) {
      setErrors(checked.errors)
      setFormError("Check the highlighted fields.")
      return
    }
    if (!turnstileToken) {
      setFormError("Confirm the security check before sending.")
      return
    }
    setPending(true)
    setFormError("")
    setErrors({})
    try {
      const response = await fetch(withBasePath("/api/feedback/"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, token, turnstileToken }),
      })
      const payload = (await response.json()) as {
        saved?: boolean
        error?: string
        errors?: Record<string, string>
      }
      if (!response.ok || !payload.saved) {
        setErrors(payload.errors ?? {})
        setFormError(payload.error || "Check the highlighted fields.")
        setTurnstileToken("")
        setTurnstileReset((value) => value + 1)
        return
      }
      setSaved(true)
    } catch {
      setFormError("We could not send the feedback. Please try again shortly.")
      setTurnstileToken("")
      setTurnstileReset((value) => value + 1)
    } finally {
      setPending(false)
    }
  }

  if (saved) return <FeedbackThanks />

  if (invite !== "ready") {
    return (
      <div className="feedback-status" role="status">
        {invite === "loading" ? (
          <p>Opening the questionnaire…</p>
        ) : invite === "missing" ? (
          <p>Please open the questionnaire from the link in your email.</p>
        ) : (
          <p>{formError || "This feedback link is not valid."}</p>
        )}
      </div>
    )
  }

  return (
    <form className="feedback-form" onSubmit={submit} noValidate>
      <p className="feedback-form-note">
        Fields marked * are required, including every rating and the final comment. Notes are optional. You may edit your name and email before sending.
      </p>
      <input className="hp-field" tabIndex={-1} autoComplete="off" name="company" aria-hidden="true" />
      <fieldset>
        <legend>Your details</legend>
        <div className="feedback-field-row">
          <label>
            Name *
            <input
              name="name"
              required
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              aria-invalid={errors.name ? true : undefined}
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </label>
          <label>
            Email *
            <input
              name="email"
              required
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-invalid={errors.email ? true : undefined}
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </label>
        </div>
        <div className="feedback-field-row">
          <label>
            Itinerary / Destination *
            <input name="destination" required aria-invalid={errors.destination ? true : undefined} />
            {errors.destination && <span className="field-error">{errors.destination}</span>}
          </label>
          <label>
            Travel dates *
            <DateRangeField
              required
              invalid={Boolean(errors.dates)}
              minDate={feedbackMinDate()}
              maxDate={feedbackMaxDate()}
            />
            {errors.dates && <span className="field-error">{errors.dates}</span>}
          </label>
        </div>
      </fieldset>
      {feedbackQuestions.map((question, index) => (
        <fieldset key={question.key}>
          <legend>
            {index + 1}. {question.label} *
          </legend>
          <div
            className="feedback-ratings"
            role="radiogroup"
            aria-required="true"
            aria-label={question.label}
            aria-invalid={errors[question.key] ? true : undefined}
          >
            {feedbackRatings.map((rating) => (
              <label key={rating.value} className="feedback-rating">
                <input type="radio" name={question.key} value={rating.value} required />
                <span>{rating.label}</span>
              </label>
            ))}
          </div>
          {errors[question.key] && <span className="field-error">{errors[question.key]}</span>}
          <label>
            Note / Remark
            <textarea name={`${question.key}Remark`} rows={3} />
          </label>
        </fieldset>
      ))}
      <fieldset>
        <legend>Final comment *</legend>
        <label>
          Final comment and suggestions for our office *
          <textarea name="finalComments" rows={5} required aria-invalid={errors.finalComments ? true : undefined} />
          {errors.finalComments && <span className="field-error">{errors.finalComments}</span>}
        </label>
      </fieldset>
      <TurnstileField resetKey={turnstileReset} onToken={setTurnstileToken} />
      {formError && (
        <p className="form-note" role="alert">
          {formError}
        </p>
      )}
      <button className="button" type="submit" disabled={pending} aria-busy={pending}>
        {pending ? (
          <>
            <span className="button-spinner" aria-hidden="true" />
            Sending...
          </>
        ) : (
          <>
            Send feedback <ArrowRightIcon size={16} />
          </>
        )}
      </button>
      <small>The questionnaire goes directly to our office and stays private.</small>
    </form>
  )
}
