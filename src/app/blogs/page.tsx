import type { Metadata } from "next"
import { JournalView } from "@/components/pages/JournalView"
import { pageMetadata } from "@/lib/seo"
import { getJournalPage } from "@/lib/wp/pages"

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const page = await getJournalPage()
  return pageMetadata(page.seo)
}

export default async function BlogsPage() {
  const page = await getJournalPage()
  return <JournalView page={page} />
}
