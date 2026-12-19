import { cache } from "react"
import { wpQuery } from "@/lib/wp/client"
import { frontendHref } from "@/lib/wp/urls"
import { mapNamasteSeo, namasteSeoFields, type NamasteSeoNode, type SeoMetadata } from "@/lib/wp/seo"

export type MenuLink = {
  label: string
  href: string
}

export type CmsImage = {
  url: string
  alt: string
}

export type SiteProfile = {
  name: string
  phone: string
  phoneDisplay: string
  email: string
  address: string
  addressShort: string
  copyright: string
  footerMission: string
  whatsapp: string
  topbar: string
  menuEyebrow: string
  menuText: string
  headerCta: MenuLink
  headerLogo: CmsImage | null
  footerLogo: CmsImage | null
  socials: MenuLink[]
  enquiryTypes: string[]
}

export type SiteShellContent = {
  homeMenu: MenuLink[]
  innerMenu: MenuLink[]
  explore: MenuLink[]
  company: MenuLink[]
  legal: MenuLink[]
  site: SiteProfile
}

export type HomeProof = {
  value: string
  label: string
  showStars: boolean
}

export type HomeBenefit = {
  icon: "crosshair" | "support" | "diamond" | "target"
  title: string
  copy: string
}

export type HomeReview = {
  quote: string
  name: string
  trip: string
}

export type HomeFaq = {
  question: string
  answer: string
}

export type HomeTour = {
  slug: string
  name: string
  days: number
  listPrice: string
  rating: string
  tags: string[]
  image: string
  imageAlt: string
  region: string
}

export type HomePageContent = {
  seo: SeoMetadata
  hero: {
    eyebrow: string
    title: string
    titleLine2: string
    copy: string
    image: CmsImage | null
    primaryCta: MenuLink
    secondaryCta: MenuLink
    proof: HomeProof[]
  }
  intro: {
    eyebrow: string
    heading: string
    paragraphs: string[]
    linkLabel: string
    linkUrl: string
  }
  toursHeading: {
    eyebrow: string
    heading: string
    copy: string
  }
  why: {
    eyebrow: string
    heading: string
    headingLine2: string
    copy: string
    benefits: HomeBenefit[]
  }
  reviews: {
    eyebrow: string
    heading: string
    items: HomeReview[]
  }
  faq: {
    eyebrow: string
    heading: string
    copy: string
    linkLabel: string
    linkUrl: string
    items: HomeFaq[]
  }
  closing: {
    eyebrow: string
    heading: string
    headingLine2: string
    copy: string
    buttonLabel: string
    buttonUrl: string
    image: CmsImage | null
  }
  newsletter: {
    eyebrow: string
    heading: string
    copy: string
  }
  tours: HomeTour[]
}

type ImageNode = { sourceUrl?: string | null; altText?: string | null } | null
type LinkNode = { label?: string | null; url?: string | null } | null
type MenuNode = { label?: string | null; url?: string | null } | null

type ShellData = {
  homeMenu?: { menuItems?: { nodes?: MenuNode[] } } | null
  innerMenu?: { menuItems?: { nodes?: MenuNode[] } } | null
  explore?: { menuItems?: { nodes?: MenuNode[] } } | null
  company?: { menuItems?: { nodes?: MenuNode[] } } | null
  legal?: { menuItems?: { nodes?: MenuNode[] } } | null
  namasteSettings?: {
    name?: string | null
    phone?: string | null
    phoneDisplay?: string | null
    email?: string | null
    address?: string | null
    addressShort?: string | null
    copyright?: string | null
    footerMission?: string | null
    whatsapp?: string | null
    topbar?: string | null
    menuEyebrow?: string | null
    menuText?: string | null
    headerCta?: LinkNode
    headerLogo?: ImageNode
    footerLogo?: ImageNode
    socials?: { name?: string | null; url?: string | null }[] | null
    enquiryTypes?: (string | null)[] | null
  } | null
}

type HomeData = {
  namastePage?: {
    namasteSeo?: NamasteSeoNode
    hero?: {
      eyebrow?: string | null
      title?: string | null
      titleLine2?: string | null
      copy?: string | null
      image?: ImageNode
      primaryCta?: LinkNode
      secondaryCta?: LinkNode
      proof?: { value?: string | null; label?: string | null; showStars?: boolean | null }[] | null
    } | null
    homeContent?: {
      intro?: {
        eyebrow?: string | null
        heading?: string | null
        paragraphs?: (string | null)[] | null
        linkLabel?: string | null
        linkUrl?: string | null
      } | null
      tours?: { eyebrow?: string | null; heading?: string | null; copy?: string | null } | null
      why?: {
        eyebrow?: string | null
        heading?: string | null
        headingLine2?: string | null
        copy?: string | null
        benefits?: { icon?: string | null; title?: string | null; copy?: string | null }[] | null
      } | null
      reviews?: {
        eyebrow?: string | null
        heading?: string | null
        items?: { quote?: string | null; name?: string | null; trip?: string | null }[] | null
      } | null
      faq?: {
        eyebrow?: string | null
        heading?: string | null
        copy?: string | null
        linkLabel?: string | null
        linkUrl?: string | null
      } | null
      closing?: {
        eyebrow?: string | null
        heading?: string | null
        headingLine2?: string | null
        copy?: string | null
        buttonLabel?: string | null
        buttonUrl?: string | null
        image?: ImageNode
      } | null
      newsletter?: { eyebrow?: string | null; heading?: string | null; copy?: string | null } | null
    } | null
  } | null
  namasteTours?: {
    slug?: string | null
    title?: string | null
    tourFields?: {
      days?: number | null
      listPrice?: string | null
      rating?: string | null
      region?: string | null
      tags?: (string | null)[] | null
      cardImage?: ImageNode
    } | null
  }[] | null
  namasteFaqs?: { title?: string | null; answer?: string | null }[] | null
}

const menuSelection = `
  menuItems(first: 50) {
    nodes { label url }
  }
`

const shellQuery = `
  query SiteShell {
    homeMenu: menu(id: "PRIMARY_HOME", idType: LOCATION) { ${menuSelection} }
    innerMenu: menu(id: "PRIMARY_INNER", idType: LOCATION) { ${menuSelection} }
    explore: menu(id: "FOOTER_EXPLORE", idType: LOCATION) { ${menuSelection} }
    company: menu(id: "FOOTER_COMPANY", idType: LOCATION) { ${menuSelection} }
    legal: menu(id: "FOOTER_LEGAL", idType: LOCATION) { ${menuSelection} }
    namasteSettings {
      name
      phone
      phoneDisplay
      email
      address
      addressShort
      copyright
      footerMission
      whatsapp
      topbar
      menuEyebrow
      menuText
      headerCta { label url }
      headerLogo { sourceUrl altText }
      footerLogo { sourceUrl altText }
      socials { name url }
      enquiryTypes
    }
  }
`

const homeQuery = `
  query HomePage {
    namastePage(role: "home") {
      namasteSeo { ${namasteSeoFields} }
      hero {
        eyebrow
        title
        titleLine2
        copy
        image { sourceUrl altText }
        primaryCta { label url }
        secondaryCta { label url }
        proof { value label showStars }
      }
      homeContent {
        intro { eyebrow heading paragraphs linkLabel linkUrl }
        tours { eyebrow heading copy }
        why { eyebrow heading headingLine2 copy benefits { icon title copy } }
        reviews { eyebrow heading items { quote name trip } }
        faq { eyebrow heading copy linkLabel linkUrl }
        closing { eyebrow heading headingLine2 copy buttonLabel buttonUrl image { sourceUrl altText } }
        newsletter { eyebrow heading copy }
      }
    }
    namasteTours {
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
    namasteFaqs(homeOnly: true) {
      title
      answer
    }
  }
`

function text(value: string | null | undefined) {
  return (value ?? "").trim()
}

function image(node: ImageNode | undefined): CmsImage | null {
  const url = text(node?.sourceUrl)
  if (!url) return null
  return { url, alt: text(node?.altText) }
}

function link(node: LinkNode | undefined, fallbackHref = "/"): MenuLink {
  return {
    label: text(node?.label),
    href: frontendHref(node?.url) || fallbackHref,
  }
}

function menu(nodes: MenuNode[] | null | undefined): MenuLink[] {
  const links: MenuLink[] = []
  for (const node of nodes ?? []) {
    const label = text(node?.label)
    const href = frontendHref(node?.url)
    if (!label || !href) continue
    links.push({ label, href })
  }
  return links
}

const benefitIcons = new Set(["crosshair", "support", "diamond", "target"])

function benefitIcon(value: string | null | undefined): HomeBenefit["icon"] {
  const icon = text(value)
  return benefitIcons.has(icon) ? (icon as HomeBenefit["icon"]) : "crosshair"
}

const FALLBACK_TITLE = "India & Nepal Tours and Travel Journeys"
const FALLBACK_DESCRIPTION =
  "Travel with local friends in India on private tours and journeys across India, Nepal and North India, with authentic experiences and 24/7 support."
const LEGACY_HOME_TITLE = "India & Nepal Tours"
const LEGACY_HOME_DESCRIPTION =
  "Discover tailor-made private tours and small-group journeys across India and Nepal with local experts, authentic experiences and 24/7 support."

export const getShell = cache(async (): Promise<SiteShellContent> => {
  const data = await wpQuery<ShellData>(shellQuery)
  const settings = data.namasteSettings
  const socialNames = new Set(["Facebook", "Instagram", "Pinterest", "YouTube"])

  return {
    homeMenu: menu(data.homeMenu?.menuItems?.nodes),
    innerMenu: menu(data.innerMenu?.menuItems?.nodes),
    explore: menu(data.explore?.menuItems?.nodes),
    company: menu(data.company?.menuItems?.nodes),
    legal: menu(data.legal?.menuItems?.nodes),
    site: {
      name: text(settings?.name) || "Namaste India 24",
      phone: text(settings?.phone),
      phoneDisplay: text(settings?.phoneDisplay),
      email: text(settings?.email),
      address: text(settings?.address),
      addressShort: text(settings?.addressShort) || text(settings?.address),
      copyright: text(settings?.copyright),
      footerMission: text(settings?.footerMission),
      whatsapp: text(settings?.whatsapp).replace(/\D/g, ""),
      topbar: text(settings?.topbar),
      menuEyebrow: text(settings?.menuEyebrow),
      menuText: text(settings?.menuText),
      headerCta: link(settings?.headerCta, "/contact-us/"),
      headerLogo: image(settings?.headerLogo),
      footerLogo: image(settings?.footerLogo),
      socials: (settings?.socials ?? []).flatMap((item) => {
        const label = text(item?.name)
        const href = text(item?.url)
        if (!label || !href || !socialNames.has(label)) return []
        return [{ label, href }]
      }),
      enquiryTypes: (settings?.enquiryTypes ?? []).map((item) => text(item)).filter(Boolean),
    },
  }
})

export const getHomePage = cache(async (): Promise<HomePageContent> => {
  const data = await wpQuery<HomeData>(homeQuery)
  const page = data.namastePage
  const content = page?.homeContent
  if (!page?.hero || !content) {
    throw new Error("The WordPress home page has no content yet.")
  }

  const heroImage = image(page.hero.image)
  const seo = mapNamasteSeo(page.namasteSeo, {
    title: text(page.hero.title) || FALLBACK_TITLE,
    description: text(page.hero.copy) || FALLBACK_DESCRIPTION,
    image: heroImage?.url || "/images/rj-copy.jpg",
    imageAlt: heroImage?.alt,
    path: "/",
  })
  // CMS often stores a bare "Home" title, or the older short homepage title.
  const currentTitle = seo.title.trim()
  if (
    /^home$/i.test(currentTitle) ||
    /^home\s*[|–-]/i.test(currentTitle) ||
    currentTitle === LEGACY_HOME_TITLE
  ) {
    seo.title = FALLBACK_TITLE
    seo.ogTitle = FALLBACK_TITLE
    seo.twitterTitle = FALLBACK_TITLE
  }
  const currentDescription = seo.description.trim()
  if (!text(page.namasteSeo?.metaDescription) || currentDescription === LEGACY_HOME_DESCRIPTION) {
    seo.description = FALLBACK_DESCRIPTION
    seo.ogDescription = FALLBACK_DESCRIPTION
    seo.twitterDescription = FALLBACK_DESCRIPTION
  }

  return {
    seo,
    hero: {
      eyebrow: text(page.hero.eyebrow),
      title: text(page.hero.title),
      titleLine2: text(page.hero.titleLine2),
      copy: text(page.hero.copy),
      image: heroImage,
      primaryCta: link(page.hero.primaryCta, "#tours"),
      secondaryCta: link(page.hero.secondaryCta, "/contact-us/"),
      proof: (page.hero.proof ?? []).flatMap((item) => {
        const value = text(item?.value)
        const label = text(item?.label)
        if (!value && !label) return []
        return [{ value, label, showStars: Boolean(item?.showStars) }]
      }),
    },
    intro: {
      eyebrow: text(content.intro?.eyebrow),
      heading: text(content.intro?.heading),
      paragraphs: (content.intro?.paragraphs ?? []).map((paragraph) => text(paragraph)).filter(Boolean),
      linkLabel: text(content.intro?.linkLabel),
      linkUrl: frontendHref(content.intro?.linkUrl),
    },
    toursHeading: {
      eyebrow: text(content.tours?.eyebrow),
      heading: text(content.tours?.heading),
      copy: text(content.tours?.copy),
    },
    why: {
      eyebrow: text(content.why?.eyebrow),
      heading: text(content.why?.heading),
      headingLine2: text(content.why?.headingLine2),
      copy: text(content.why?.copy),
      benefits: (content.why?.benefits ?? []).flatMap((benefit) => {
        const title = text(benefit?.title)
        if (!title) return []
        return [
          {
            icon: benefitIcon(benefit?.icon),
            title,
            copy: text(benefit?.copy),
          },
        ]
      }),
    },
    reviews: {
      eyebrow: text(content.reviews?.eyebrow),
      heading: text(content.reviews?.heading),
      items: (content.reviews?.items ?? []).flatMap((review) => {
        const quote = text(review?.quote)
        const name = text(review?.name)
        if (!quote || !name) return []
        return [{ quote, name, trip: text(review?.trip) }]
      }),
    },
    faq: {
      eyebrow: text(content.faq?.eyebrow),
      heading: text(content.faq?.heading),
      copy: text(content.faq?.copy),
      linkLabel: text(content.faq?.linkLabel),
      linkUrl: frontendHref(content.faq?.linkUrl),
      items: (data.namasteFaqs ?? []).flatMap((item) => {
        const question = text(item?.title)
        const answer = text(item?.answer)
        if (!question || !answer) return []
        return [{ question, answer }]
      }),
    },
    closing: {
      eyebrow: text(content.closing?.eyebrow),
      heading: text(content.closing?.heading),
      headingLine2: text(content.closing?.headingLine2),
      copy: text(content.closing?.copy),
      buttonLabel: text(content.closing?.buttonLabel),
      buttonUrl: frontendHref(content.closing?.buttonUrl),
      image: image(content.closing?.image),
    },
    newsletter: {
      eyebrow: text(content.newsletter?.eyebrow),
      heading: text(content.newsletter?.heading),
      copy: text(content.newsletter?.copy),
    },
    tours: (data.namasteTours ?? []).flatMap((tour) => {
      const slug = text(tour?.slug)
      const name = text(tour?.title)
      const fields = tour?.tourFields
      const card = image(fields?.cardImage)
      if (!slug || !name || !card) return []
      return [
        {
          slug,
          name,
          days: Number(fields?.days ?? 0),
          listPrice: text(fields?.listPrice),
          rating: text(fields?.rating),
          tags: (fields?.tags ?? []).map((tag) => text(tag)).filter(Boolean),
          image: card.url,
          imageAlt: card.alt,
          region: text(fields?.region),
        },
      ]
    }),
  }
})
