import { cache } from "react"
import { wpQuery } from "@/lib/wp/client"
import { frontendHref } from "@/lib/wp/urls"
import { mapNamasteSeo, namasteSeoFields, type NamasteSeoNode, type SeoMetadata } from "@/lib/wp/seo"

type ImageNode = { sourceUrl?: string | null; altText?: string | null } | null

export type PageImage = { url: string; alt: string }

export type PageSeo = SeoMetadata

type HeroNode = {
  eyebrow?: string | null
  title?: string | null
  copy?: string | null
  image?: ImageNode
} | null

type SeoNode = NamasteSeoNode

function text(value: string | null | undefined) {
  return (value ?? "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#8217;|’/g, "’").replace(/\s+/g, " ").trim()
}

function lines(values: (string | null)[] | null | undefined) {
  return (values ?? []).map((value) => text(value)).filter(Boolean)
}

function image(node: ImageNode | undefined, fallback: string): PageImage {
  const url = text(node?.sourceUrl)
  if (!url) return { url: fallback, alt: "" }
  return { url, alt: text(node?.altText) }
}

function seo(node: SeoNode | undefined, fallbackTitle: string, fallbackDescription: string, heroImage: PageImage, path: string): PageSeo {
  return mapNamasteSeo(node, {
    title: fallbackTitle,
    description: fallbackDescription,
    image: heroImage.url,
    imageAlt: heroImage.alt,
    path,
  })
}

const pageFields = `
  title
  content
  namasteSeo { ${namasteSeoFields} }
  hero { eyebrow title copy image { sourceUrl altText } }
`

export type AboutPage = {
  seo: PageSeo
  hero: { eyebrow: string; title: string; copy: string; image: PageImage }
  story: { eyebrow: string; heading: string; paragraphs: string[] }
  benefitEyebrow: string
  benefitHeading: string
  benefits: string[]
  mission: { eyebrow: string; heading: string; paragraphs: string[] }
  principles: { eyebrow: string; items: string[]; copy: string }
  why: { eyebrow: string; heading: string; aside: string; statsEyebrow: string; stats: { figure: string; label: string }[] }
  cta: { eyebrow: string; heading: string; copy: string; buttonLabel: string; buttonUrl: string }
}

export type FounderPage = {
  seo: PageSeo
  hero: { eyebrow: string; title: string; copy: string; image: PageImage }
  story: { eyebrow: string; heading: string; paragraphs: string[] }
  cta: { label: string; url: string }
}

export type GalleryPage = {
  seo: PageSeo
  hero: { eyebrow: string; title: string; copy: string; image: PageImage }
  intro: { eyebrow: string; heading: string; copy: string }
  images: { src: string; alt: string }[]
}

export type ContactPageContent = {
  seo: PageSeo
  hero: { eyebrow: string; title: string; copy: string; image: PageImage }
  intro: { eyebrow: string; heading: string; copy: string }
}

export type FaqPageContent = {
  seo: PageSeo
  hero: { eyebrow: string; title: string; copy: string; image: PageImage }
  intro: { eyebrow: string; heading: string; copy: string; buttonLabel: string; buttonUrl: string }
  items: { question: string; answer: string }[]
}

export type JournalEntry = {
  slug: string
  title: string
  excerpt: string
  date: string
  dateLabel: string
  image: PageImage
  kicker: string
}

export type JournalPageContent = {
  seo: PageSeo
  hero: { eyebrow: string; title: string; copy: string; image: PageImage }
  entries: JournalEntry[]
}

export type JournalArticle = JournalEntry & {
  contentHtml: string
  sidebar: { eyebrow: string; title: string; copy: string; ctaLabel: string; ctaUrl: string }
  seo: PageSeo
}

export type LegalPageContent = {
  seo: PageSeo
  hero: { eyebrow: string; title: string; copy: string; image: PageImage }
  html: string
}

type AboutData = {
  namastePage?: {
    title?: string | null
    namasteSeo?: SeoNode
    hero?: HeroNode
    aboutContent?: {
      story?: { eyebrow?: string | null; heading?: string | null; paragraphs?: (string | null)[] | null } | null
      benefitEyebrow?: string | null
      benefitHeading?: string | null
      benefits?: (string | null)[] | null
      mission?: { eyebrow?: string | null; heading?: string | null; paragraphs?: (string | null)[] | null } | null
      principles?: { eyebrow?: string | null; items?: (string | null)[] | null; copy?: string | null } | null
      why?: {
        eyebrow?: string | null
        heading?: string | null
        aside?: string | null
        statsEyebrow?: string | null
        stats?: { figure?: string | null; label?: string | null }[] | null
      } | null
      cta?: {
        eyebrow?: string | null
        heading?: string | null
        copy?: string | null
        buttonLabel?: string | null
        buttonUrl?: string | null
      } | null
    } | null
  } | null
}

const aboutQuery = `
  query AboutPage {
    namastePage(role: "about") {
      ${pageFields}
      aboutContent {
        story { eyebrow heading paragraphs }
        benefitEyebrow
        benefitHeading
        benefits
        mission { eyebrow heading paragraphs }
        principles { eyebrow items copy }
        why { eyebrow heading aside statsEyebrow stats { figure label } }
        cta { eyebrow heading copy buttonLabel buttonUrl }
      }
    }
  }
`

export const getAboutPage = cache(async (): Promise<AboutPage> => {
  const data = await wpQuery<AboutData>(aboutQuery)
  const page = data.namastePage
  const content = page?.aboutContent
  if (!page?.hero || !content) throw new Error("The About page is missing in WordPress.")
  const heroImage = image(page.hero.image, "/images/ab-ni24-1.png")
  const copy = text(page.hero.copy)
  return {
    seo: seo(page.namasteSeo, "About Our India and Nepal Travel Team", copy || "Namaste India 24 crafts private and small-group journeys through Rajasthan, India and Nepal, with personal itineraries and 24/7 support.", heroImage, "/about-us/"),
    hero: { eyebrow: text(page.hero.eyebrow), title: text(page.hero.title), copy, image: heroImage },
    story: {
      eyebrow: text(content.story?.eyebrow),
      heading: text(content.story?.heading),
      paragraphs: lines(content.story?.paragraphs),
    },
    benefitEyebrow: text(content.benefitEyebrow),
    benefitHeading: text(content.benefitHeading),
    benefits: lines(content.benefits),
    mission: {
      eyebrow: text(content.mission?.eyebrow),
      heading: text(content.mission?.heading),
      paragraphs: lines(content.mission?.paragraphs),
    },
    principles: {
      eyebrow: text(content.principles?.eyebrow),
      items: lines(content.principles?.items),
      copy: text(content.principles?.copy),
    },
    why: {
      eyebrow: text(content.why?.eyebrow),
      heading: text(content.why?.heading),
      aside: text(content.why?.aside),
      statsEyebrow: text(content.why?.statsEyebrow),
      stats: (content.why?.stats ?? []).flatMap((stat) => {
        const figure = text(stat?.figure)
        const label = text(stat?.label)
        if (!figure && !label) return []
        return [{ figure, label }]
      }),
    },
    cta: {
      eyebrow: text(content.cta?.eyebrow),
      heading: text(content.cta?.heading),
      copy: text(content.cta?.copy),
      buttonLabel: text(content.cta?.buttonLabel),
      buttonUrl: frontendHref(content.cta?.buttonUrl),
    },
  }
})

type FounderData = {
  namastePage?: {
    namasteSeo?: SeoNode
    hero?: HeroNode
    founderContent?: {
      story?: { eyebrow?: string | null; heading?: string | null; paragraphs?: (string | null)[] | null } | null
      cta?: { label?: string | null; url?: string | null } | null
    } | null
  } | null
}

const founderQuery = `
  query FounderPage {
    namastePage(role: "about-me") {
      ${pageFields}
      founderContent { story { eyebrow heading paragraphs } cta { label url } }
    }
  }
`

export const getFounderPage = cache(async (): Promise<FounderPage> => {
  const data = await wpQuery<FounderData>(founderQuery)
  const page = data.namastePage
  if (!page?.hero || !page.founderContent) throw new Error("The Meet Sunny page is missing in WordPress.")
  const heroImage = image(page.hero.image, "/images/NI1.jpg")
  const description = text(page.hero.copy) || text(page.founderContent.story?.paragraphs?.[0])
  return {
    seo: seo(page.namasteSeo, "Meet Sunny, Founder and India Tour Host", description || "Meet Suryabhan Sunny Purawat, founder of Namaste India 24, and how small-group and tailor-made India and Nepal tours are planned.", heroImage, "/about-me/"),
    hero: {
      eyebrow: text(page.hero.eyebrow),
      title: text(page.hero.title),
      copy: text(page.hero.copy),
      image: heroImage,
    },
    story: {
      eyebrow: text(page.founderContent.story?.eyebrow),
      heading: text(page.founderContent.story?.heading),
      paragraphs: lines(page.founderContent.story?.paragraphs),
    },
    cta: {
      label: text(page.founderContent.cta?.label),
      url: frontendHref(page.founderContent.cta?.url),
    },
  }
})

type GalleryData = {
  namastePage?: {
    namasteSeo?: SeoNode
    hero?: HeroNode
    galleryContent?: {
      eyebrow?: string | null
      heading?: string | null
      copy?: string | null
      images?: { sourceUrl?: string | null; altText?: string | null }[] | null
    } | null
  } | null
}

const galleryQuery = `
  query GalleryPage {
    namastePage(role: "gallery") {
      ${pageFields}
      galleryContent {
        eyebrow
        heading
        copy
        images { sourceUrl altText }
      }
    }
  }
`

export const getGalleryPage = cache(async (): Promise<GalleryPage> => {
  const data = await wpQuery<GalleryData>(galleryQuery)
  const page = data.namastePage
  if (!page?.hero) throw new Error("The gallery page is missing in WordPress.")
  const images = (page.galleryContent?.images ?? []).flatMap((item) => {
    const src = text(item?.sourceUrl)
    if (!src) return []
    return [{ src, alt: text(item?.altText) }]
  })
  const heroImage = image(page.hero.image, images[0]?.src || "/images/tm-copy.jpg")
  return {
    seo: seo(page.namasteSeo, "India Travel Gallery of Real Guest Photos", text(page.hero.copy) || "See real guest photos from Namaste India 24 journeys across India and Nepal, including Rajasthan, family holidays and shared meals.", heroImage, "/our-gallery/"),
    hero: {
      eyebrow: text(page.hero.eyebrow),
      title: text(page.hero.title),
      copy: text(page.hero.copy),
      image: heroImage,
    },
    intro: {
      eyebrow: text(page.galleryContent?.eyebrow),
      heading: text(page.galleryContent?.heading),
      copy: text(page.galleryContent?.copy),
    },
    images,
  }
})

type SimplePageData = {
  namastePage?: {
    title?: string | null
    content?: string | null
    namasteSeo?: SeoNode
    hero?: HeroNode
    contactContent?: { eyebrow?: string | null; heading?: string | null; copy?: string | null } | null
    faqPageContent?: {
      eyebrow?: string | null
      heading?: string | null
      copy?: string | null
      buttonLabel?: string | null
      buttonUrl?: string | null
    } | null
  } | null
  namasteFaqs?: { title?: string | null; answer?: string | null }[] | null
}

const contactQuery = `
  query ContactPage {
    namastePage(role: "contact") {
      ${pageFields}
      contactContent { eyebrow heading copy }
    }
  }
`

export const getContactPage = cache(async (): Promise<ContactPageContent> => {
  const data = await wpQuery<SimplePageData>(contactQuery)
  const page = data.namastePage
  if (!page?.hero) throw new Error("The contact page is missing in WordPress.")
  const heroImage = image(page.hero.image, "/images/btm-copy.jpg")
  return {
    seo: seo(page.namasteSeo, "Contact Our India and Nepal Tour Team", text(page.hero.copy) || "Contact Namaste India 24 to plan a private or small-group India or Nepal tour. Call, email or send an enquiry to our Udaipur team.", heroImage, "/contact-us/"),
    hero: {
      eyebrow: text(page.hero.eyebrow),
      title: text(page.hero.title),
      copy: text(page.hero.copy),
      image: heroImage,
    },
    intro: {
      eyebrow: text(page.contactContent?.eyebrow),
      heading: text(page.contactContent?.heading),
      copy: text(page.contactContent?.copy),
    },
  }
})

const faqQuery = `
  query FaqPage {
    namastePage(role: "faq") {
      ${pageFields}
      faqPageContent { eyebrow heading copy buttonLabel buttonUrl }
    }
    namasteFaqs { title answer }
  }
`

export const getFaqPage = cache(async (): Promise<FaqPageContent> => {
  const data = await wpQuery<SimplePageData>(faqQuery)
  const page = data.namastePage
  if (!page?.hero) throw new Error("The FAQ page is missing in WordPress.")
  const heroImage = image(page.hero.image, "/images/tm-copy.jpg")
  return {
    seo: seo(page.namasteSeo, "India Tour Booking FAQs and Travel Help", text(page.hero.copy) || "Find answers about Namaste India 24 India and Nepal tours, bookings, custom itineraries, payments, changes and 24/7 travel support.", heroImage, "/faq/"),
    hero: {
      eyebrow: text(page.hero.eyebrow),
      title: text(page.hero.title),
      copy: text(page.hero.copy),
      image: heroImage,
    },
    intro: {
      eyebrow: text(page.faqPageContent?.eyebrow),
      heading: text(page.faqPageContent?.heading),
      copy: text(page.faqPageContent?.copy),
      buttonLabel: text(page.faqPageContent?.buttonLabel),
      buttonUrl: frontendHref(page.faqPageContent?.buttonUrl),
    },
    items: (data.namasteFaqs ?? []).flatMap((item) => {
      const question = text(item?.title)
      const answer = text(item?.answer)
      if (!question || !answer) return []
      return [{ question, answer }]
    }),
  }
})

type PostNode = {
  slug?: string | null
  title?: string | null
  excerpt?: string | null
  content?: string | null
  date?: string | null
  featuredImage?: { node?: ImageNode } | null
  kicker?: string | null
  articleSidebar?: {
    eyebrow?: string | null
    title?: string | null
    copy?: string | null
    ctaLabel?: string | null
    ctaUrl?: string | null
  } | null
  namasteSeo?: SeoNode
}

function formatDate(value: string) {
  const day = value.slice(0, 10)
  const parsed = new Date(`${day}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return value
  return parsed.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
}

function entry(node: PostNode): JournalEntry | null {
  const slug = text(node.slug)
  const title = text(node.title)
  if (!slug || !title) return null
  return {
    slug,
    title,
    excerpt: text(node.excerpt),
    date: text(node.date),
    dateLabel: formatDate(text(node.date)),
    image: image(node.featuredImage?.node, "/images/NI2.jpg"),
    kicker: text(node.kicker),
  }
}

const journalQuery = `
  query JournalPage {
    namastePage(role: "journal") {
      ${pageFields}
    }
    posts(first: 20, where: { status: PUBLISH, orderby: { field: DATE, order: DESC } }) {
      nodes {
        slug
        title
        excerpt
        date
        featuredImage { node { sourceUrl altText } }
        kicker
      }
    }
  }
`

type JournalData = {
  namastePage?: { namasteSeo?: SeoNode; hero?: HeroNode } | null
  posts?: { nodes?: PostNode[] } | null
}

export const getJournalPage = cache(async (): Promise<JournalPageContent> => {
  const data = await wpQuery<JournalData>(journalQuery)
  const page = data.namastePage
  if (!page?.hero) throw new Error("The journal page is missing in WordPress.")
  const heroImage = image(page.hero.image, "/images/NI2.jpg")
  return {
    seo: seo(page.namasteSeo, "India and Nepal Travel Journal Guides", text(page.hero.copy) || "Read India and Nepal travel guides, trip planning advice and practical tips for meaningful journeys from the Namaste India 24 team.", heroImage, "/blogs/"),
    hero: {
      eyebrow: text(page.hero.eyebrow),
      title: text(page.hero.title),
      copy: text(page.hero.copy),
      image: heroImage,
    },
    entries: (data.posts?.nodes ?? []).flatMap((node) => {
      const item = node ? entry(node) : null
      return item ? [item] : []
    }),
  }
})

const articleQuery = `
  query JournalArticle($slug: ID!) {
    post(id: $slug, idType: SLUG) {
      slug
      title
      excerpt
      content
      date
      featuredImage { node { sourceUrl altText } }
      kicker
      articleSidebar { eyebrow title copy ctaLabel ctaUrl }
      namasteSeo { ${namasteSeoFields} }
    }
  }
`

export const getJournalArticle = cache(async (slug: string): Promise<JournalArticle | null> => {
  const data = await wpQuery<{ post?: PostNode | null }>(articleQuery, { slug })
  const post = data.post
  if (!post) return null
  const item = entry(post)
  if (!item) return null
  const sidebar = post.articleSidebar
  return {
    ...item,
    contentHtml: post.content ?? "",
    sidebar: {
      eyebrow: text(sidebar?.eyebrow),
      title: text(sidebar?.title),
      copy: text(sidebar?.copy),
      ctaLabel: text(sidebar?.ctaLabel),
      ctaUrl: frontendHref(sidebar?.ctaUrl),
    },
    seo: seo(post.namasteSeo, item.title, item.excerpt, item.image, `/${item.slug}/`),
  }
})

async function legalPage(role: "terms" | "privacy", path: string, fallbackImage: string): Promise<LegalPageContent> {
  const data = await wpQuery<SimplePageData>(
    `query LegalPage { namastePage(role: "${role}") { ${pageFields} } }`,
  )
  const page = data.namastePage
  if (!page?.hero) throw new Error(`The ${role} page is missing in WordPress.`)
  const heroImage = image(page.hero.image, fallbackImage)
  return {
    seo: seo(
      page.namasteSeo,
      role === "privacy" ? "Privacy Policy and Personal Data Use" : "Terms and Conditions for Tour Bookings",
      text(page.hero.copy) ||
        (role === "privacy"
          ? "Learn how Namaste India 24 collects, uses, protects and shares personal information from the website, cookies and travel enquiries."
          : "Read Namaste India 24 terms for India and Nepal tour enquiries, bookings, payments, changes, cancellations and traveller duties."),
      heroImage,
      path,
    ),
    hero: {
      eyebrow: text(page.hero.eyebrow),
      title: text(page.hero.title) || text(page.title),
      copy: text(page.hero.copy),
      image: heroImage,
    },
    html: page.content ?? "",
  }
}

export const getTermsPage = cache(() => legalPage("terms", "/terms-and-conditions/", "/images/ab-ni24-1.png"))
export const getPrivacyPage = cache(() => legalPage("privacy", "/privacy-policy/", "/images/ab-ni24-1.png"))
