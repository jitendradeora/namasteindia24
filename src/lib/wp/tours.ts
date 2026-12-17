import { cache } from "react"
import { wpQuery } from "@/lib/wp/client"
import { categoryPath, tourPath } from "@/lib/wp/urls"
import { mapNamasteSeo, namasteSeoFields, type NamasteSeoNode, type SeoMetadata } from "@/lib/wp/seo"
import type { HomeTour } from "@/lib/wp/content"

type ImageNode = { sourceUrl?: string | null; altText?: string | null } | null

export type TourSection = {
  summary: string
  paragraphs: string[]
}

export type CmsTour = {
  slug: string
  name: string
  title: string
  days: number
  listPrice: string
  price: string
  rating: string
  tags: string[]
  image: string
  hero: string
  heroAlt: string
  region: string
  category: string
  categoryPath: string
  intro: string
  description: string
  route: string
  groupSize: string
  travelStyle: string
  healthNote: string
  itinerary: TourSection[]
  included: string[]
  excluded: string[]
  extras: string[]
  documents: string[]
  seasons: string[]
  seasonNotes: string[]
  path: string
  seo: SeoMetadata
}

export type TourCategoryPage = {
  slug: string
  name: string
  heading: string
  description: string
  path: string
  image: string
  imageAlt: string
  tours: HomeTour[]
  seo: SeoMetadata
}

type TourFieldsNode = {
  pageTitle?: string | null
  days?: number | null
  listPrice?: string | null
  price?: string | null
  rating?: string | null
  region?: string | null
  category?: string | null
  categorySlug?: string | null
  intro?: string | null
  route?: string | null
  groupSize?: string | null
  travelStyle?: string | null
  healthNote?: string | null
  tags?: (string | null)[] | null
  cardImage?: ImageNode
  heroImage?: ImageNode
  itinerary?: { summary?: string | null; paragraphs?: (string | null)[] | null }[] | null
  included?: (string | null)[] | null
  excluded?: (string | null)[] | null
  extras?: (string | null)[] | null
  documents?: (string | null)[] | null
  seasons?: (string | null)[] | null
  seasonNotes?: (string | null)[] | null
} | null

type TourNode = {
  slug?: string | null
  title?: string | null
  tourFields?: TourFieldsNode
  namasteSeo?: NamasteSeoNode
} | null

const tourFields = `
  pageTitle
  days
  listPrice
  price
  rating
  region
  category
  categorySlug
  intro
  route
  groupSize
  travelStyle
  healthNote
  tags
  cardImage { sourceUrl altText }
  heroImage { sourceUrl altText }
  itinerary { summary paragraphs }
  included
  excluded
  extras
  documents
  seasons
  seasonNotes
`

function text(value: string | null | undefined) {
  return (value ?? "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim()
}

function lines(values: (string | null)[] | null | undefined) {
  return (values ?? []).map((value) => text(value)).filter(Boolean)
}

function cardTour(node: TourNode): HomeTour | null {
  const slug = text(node?.slug)
  const name = text(node?.title)
  const fields = node?.tourFields
  const image = text(fields?.cardImage?.sourceUrl)
  if (!slug || !name || !image) return null
  return {
    slug,
    name,
    days: Number(fields?.days ?? 0),
    listPrice: text(fields?.listPrice),
    rating: text(fields?.rating),
    tags: lines(fields?.tags),
    image,
    imageAlt: text(fields?.cardImage?.altText),
    region: text(fields?.region),
  }
}

function fullTour(node: TourNode): CmsTour | null {
  const card = cardTour(node)
  const fields = node?.tourFields
  if (!card || !fields) return null
  const hero = text(fields.heroImage?.sourceUrl) || card.image
  const title = text(fields.pageTitle) || card.name
  const intro = text(fields.intro)
  const categorySlug = text(fields.categorySlug)
  return {
    ...card,
    title,
    price: text(fields.price) || card.listPrice,
    hero,
    heroAlt: text(fields.heroImage?.altText) || card.name,
    category: text(fields.category),
    categoryPath: categoryPath(categorySlug),
    intro,
    description: text(node?.namasteSeo?.metaDescription) || intro,
    route: text(fields.route),
    groupSize: text(fields.groupSize),
    travelStyle: text(fields.travelStyle),
    healthNote: text(fields.healthNote),
    itinerary: (fields.itinerary ?? []).flatMap((section) => {
      const summary = text(section?.summary)
      const paragraphs = lines(section?.paragraphs)
      if (!summary && paragraphs.length === 0) return []
      return [{ summary, paragraphs }]
    }),
    included: lines(fields.included),
    excluded: lines(fields.excluded),
    extras: lines(fields.extras),
    documents: lines(fields.documents),
    seasons: lines(fields.seasons),
    seasonNotes: lines(fields.seasonNotes),
    path: tourPath(card.slug),
    seo: mapNamasteSeo(node?.namasteSeo, {
      title,
      description: text(node?.namasteSeo?.metaDescription) || intro,
      image: hero,
      imageAlt: text(fields.heroImage?.altText) || card.name,
      path: tourPath(card.slug),
    }),
  }
}

export const getTourCategory = cache(async (slug: string): Promise<TourCategoryPage | null> => {
  const data = await wpQuery<{
    namasteTourCategory?: {
      name?: string | null
      heading?: string | null
      slug?: string | null
      description?: string | null
      featuredImage?: ImageNode
      namasteSeo?: NamasteSeoNode
      tours?: TourNode[] | null
    } | null
  }>(
    `
      query TourCategory($slug: String!) {
        namasteTourCategory(slug: $slug) {
          name
          heading
          slug
          description
          featuredImage { sourceUrl altText }
          namasteSeo { ${namasteSeoFields} }
          tours {
            slug
            title
            tourFields {
              days
              listPrice
              rating
              region
              tags
              cardImage { sourceUrl altText }
            }
          }
        }
      }
    `,
    { slug },
  )
  const category = data.namasteTourCategory
  const name = text(category?.name)
  const categorySlug = text(category?.slug)
  if (!category || !name || !categorySlug) return null
  const imageUrl = text(category.featuredImage?.sourceUrl)
  const imageAlt = text(category.featuredImage?.altText) || name
  const path = categoryPath(categorySlug)
  const description = text(category.description)
  const heading = text(category.heading) || name
  return {
    slug: categorySlug,
    name,
    heading,
    description,
    path,
    image: imageUrl,
    imageAlt,
    seo: mapNamasteSeo(category.namasteSeo, {
      title: name,
      description,
      image: imageUrl,
      imageAlt,
      path,
    }),
    tours: (category.tours ?? []).flatMap((tour) => {
      const card = cardTour(tour)
      return card ? [card] : []
    }),
  }
})

export const getCmsTour = cache(async (slug: string): Promise<CmsTour | null> => {
  const data = await wpQuery<{ tour?: TourNode }>(
    `
      query TourBySlug($slug: ID!) {
        tour(id: $slug, idType: SLUG) {
          slug
          title
          namasteSeo { ${namasteSeoFields} }
          tourFields { ${tourFields} }
        }
      }
    `,
    { slug },
  )
  return fullTour(data.tour ?? null)
})

export const getTourSlugs = cache(async (): Promise<string[]> => {
  const data = await wpQuery<{ namasteTours?: { slug?: string | null }[] | null }>(`
    query TourSlugs {
      namasteTours { slug }
    }
  `)
  return (data.namasteTours ?? []).map((tour) => text(tour?.slug)).filter(Boolean)
})

export function euroAmount(price: string) {
  return price.replace(/[^\d]/g, "")
}
