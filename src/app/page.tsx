import type { Metadata } from "next"
import { HomePage } from "@/components/pages/HomePage"
import { pageMetadata } from "@/lib/seo"
import { getHomePage, getShell } from "@/lib/wp/content"

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const home = await getHomePage()
  return pageMetadata(home.seo)
}

export default async function Page() {
  const [home, shell] = await Promise.all([getHomePage(), getShell()])
  return <HomePage home={home} whatsapp={shell.site.whatsapp} />
}
