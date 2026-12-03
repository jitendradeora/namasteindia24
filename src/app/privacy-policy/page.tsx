import type { Metadata } from "next"
import { LegalView } from "@/components/pages/LegalView"
import { pageMetadata } from "@/lib/seo"
import { getPrivacyPage } from "@/lib/wp/pages"

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPrivacyPage()
  return pageMetadata(page.seo)
}

export default async function PrivacyPage() {
  const page = await getPrivacyPage()
  return <LegalView page={page} />
}
