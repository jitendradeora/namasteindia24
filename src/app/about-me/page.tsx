import type { Metadata } from "next"
import { FounderView } from "@/components/pages/AboutView"
import { pageMetadata } from "@/lib/seo"
import { getFounderPage } from "@/lib/wp/pages"

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const page = await getFounderPage()
  return pageMetadata(page.seo)
}

export default async function AboutMePage() {
  const page = await getFounderPage()
  return <FounderView page={page} />
}
