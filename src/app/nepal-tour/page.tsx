import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ListingView } from "@/components/pages/ListingView"
import { pageMetadata } from "@/lib/seo"
import { getTourCategory } from "@/lib/wp/tours"

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const page = await getTourCategory("nepal-tours")
  if (!page) return { title: "Nepal Tours" }
  return pageMetadata(page.seo)
}

export default async function NepalTourPage() {
  const page = await getTourCategory("nepal-tours")
  if (!page) notFound()
  return <ListingView page={page} />
}
