import type { Metadata } from "next"
import { LegalView } from "@/components/pages/LegalView"
import { pageMetadata } from "@/lib/seo"
import { getTermsPage } from "@/lib/wp/pages"

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const page = await getTermsPage()
  return pageMetadata(page.seo)
}

export default async function TermsPage() {
  const page = await getTermsPage()
  return <LegalView page={page} />
}
