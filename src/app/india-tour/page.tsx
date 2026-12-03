import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ListingView } from "@/components/pages/ListingView"
import { pageMetadata } from "@/lib/seo"
import { getTourCategory } from "@/lib/wp/tours"

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const page = await getTourCategory("india-tours")
  if (!page) return { title: "India Tours" }
  return pageMetadata(page.seo)
}

export default async function IndiaTourPage() {
  const page = await getTourCategory("india-tours")
  if (!page) notFound()
  return <ListingView page={page} />
}
