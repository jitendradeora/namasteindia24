import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { BlogArticle } from "@/components/pages/BlogArticle"
import { TourView } from "@/components/pages/TourView"
import { pageMetadata } from "@/lib/seo"
import { getJournalArticle, getJournalPage } from "@/lib/wp/pages"
import { getCmsTour, getTourSlugs } from "@/lib/wp/tours"

type Props = { params: Promise<{ slug: string }> }

export const revalidate = 60

export async function generateStaticParams() {
  const [slugs, journal] = await Promise.all([
    getTourSlugs().catch(() => []),
    getJournalPage().catch(() => null),
  ])
  return [
    ...slugs.map((slug) => ({ slug })),
    ...(journal?.entries.map((entry) => ({ slug: entry.slug })) ?? []),
  ]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const tour = await getCmsTour(slug)
  if (tour) {
    return pageMetadata({ ...tour.seo, type: "website" })
  }
  const article = await getJournalArticle(slug)
  if (article) {
    return pageMetadata({
      ...article.seo,
      type: "article",
      publishedTime: article.date,
    })
  }
  return { title: "Page not found", robots: { index: false, follow: false } }
}

export default async function SlugPage({ params }: Props) {
  const { slug } = await params
  const tour = await getCmsTour(slug)
  if (tour) return <TourView tour={tour} />
  const article = await getJournalArticle(slug)
  if (article) return <BlogArticle article={article} />
  notFound()
}
