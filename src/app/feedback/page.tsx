import type { Metadata } from "next"
import { FeedbackForm } from "@/components/FeedbackForm"
import { SiteShell } from "@/components/SiteShell"
import { pageMetadata } from "@/lib/seo"

export const dynamic = "force-dynamic"

export const metadata: Metadata = pageMetadata({
  title: "Post-travel satisfaction questionnaire",
  description: "Private post-travel questionnaire for Namaste India 24 guests.",
  path: "/feedback/",
  noIndex: true,
  noFollow: true,
})

type Props = {
  searchParams: Promise<{ token?: string }>
}

export default async function FeedbackPage({ searchParams }: Props) {
  const token = (await searchParams).token?.trim() ?? ""
  return (
    <SiteShell>
      <section className="feedback-page">
        <header className="feedback-simple-head">
          <p>NAMASTE INDIA 24</p>
          <h1>POST-TRAVEL SATISFACTION QUESTIONNAIRE</h1>
        </header>
        <FeedbackForm token={token} />
      </section>
    </SiteShell>
  )
}
