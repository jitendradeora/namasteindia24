import type { Metadata } from "next"
import { AboutView } from "@/components/pages/AboutView"
import { pageMetadata } from "@/lib/seo"
import { getAboutPage } from "@/lib/wp/pages"

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const page = await getAboutPage()
  return pageMetadata(page.seo)
}

export default async function AboutPage() {
  const page = await getAboutPage()
  return <AboutView page={page} />
}
