import { isFeedbackDateValue } from "@/lib/travel-dates"

export const feedbackRatings = [
  { value: "excellent", label: "Excellent" },
  { value: "good", label: "Good" },
  { value: "fair", label: "Fair" },
  { value: "poor", label: "Poor" },
] as const

export const feedbackQuestions = [
  {
    key: "q1",
    label: "How do you rate communication with our office before departure?",
  },
  {
    key: "q2",
    label: "How was the experience at the selected hotels?",
  },
  {
    key: "q3",
    label: "How was the experience with the tour guide?",
  },
  {
    key: "q4",
    label: "How was the experience with transport and the driver?",
  },
  {
    key: "q5",
    label: "How was the overall experience of the travel itinerary?",
  },
] as const

export type FeedbackRating = (typeof feedbackRatings)[number]["value"]
export type FeedbackQuestionKey = (typeof feedbackQuestions)[number]["key"]

export type FeedbackFields = {
  token: string
  name: string
  email: string
  destination: string
  dates: string
  q1: string
  q1Remark: string
  q2: string
  q2Remark: string
  q3: string
  q3Remark: string
  q4: string
  q4Remark: string
  q5: string
  q5Remark: string
  finalComments: string
}

const ratingValues = new Set<string>(feedbackRatings.map((item) => item.value))

function clean(value: unknown, length: number) {
  if (typeof value !== "string") return ""
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim().slice(0, length)
}

function cleanMultiline(value: unknown, length: number) {
  if (typeof value !== "string") return ""
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, " ").trim().slice(0, length)
}

export function isFeedbackToken(value: unknown): value is string {
  return typeof value === "string" && /^[a-f0-9]{64}$/.test(value)
}

export function validateFeedback(input: Record<string, unknown>): {
  errors: Record<string, string>
  feedback: FeedbackFields | null
} {
  const errors: Record<string, string> = {}
  const token = clean(input.token, 80)
  const name = clean(input.name, 120)
  const email = clean(input.email, 120).toLowerCase()
  const destination = clean(input.destination, 160)
  const dates = clean(input.dates, 80)
  const finalComments = cleanMultiline(input.finalComments, 2000)

  if (!isFeedbackToken(token)) errors.token = "This feedback link is not valid."
  if (name.length < 2) errors.name = "Enter your name."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email address."
  if (destination.length < 2) errors.destination = "Enter the itinerary or destination."
  if (!isFeedbackDateValue(dates)) errors.dates = "Select the travel dates from the calendar."
  if (finalComments.length < 2) errors.finalComments = "Enter a final comment."

  const answers: Record<string, string> = {}
  for (const question of feedbackQuestions) {
    const rating = clean(input[question.key], 20)
    const remark = cleanMultiline(input[`${question.key}Remark`], 1000)
    if (!ratingValues.has(rating)) errors[question.key] = "Choose a rating."
    answers[question.key] = rating
    answers[`${question.key}Remark`] = remark
  }

  if (Object.keys(errors).length > 0) {
    return { errors, feedback: null }
  }

  return {
    errors,
    feedback: {
      token,
      name,
      email,
      destination,
      dates,
      q1: answers.q1,
      q1Remark: answers.q1Remark,
      q2: answers.q2,
      q2Remark: answers.q2Remark,
      q3: answers.q3,
      q3Remark: answers.q3Remark,
      q4: answers.q4,
      q4Remark: answers.q4Remark,
      q5: answers.q5,
      q5Remark: answers.q5Remark,
      finalComments,
    },
  }
}
