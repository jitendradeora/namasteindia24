import type { Metadata } from "next"
import { ContactForm } from "@/components/ContactForm"
import { trackAttrs } from "@/lib/analytics"
import { PageSchema } from "@/components/JsonLd"
import { PageHero } from "@/components/PageHero"
import { SiteShell } from "@/components/SiteShell"
import { breadcrumb, jsonGraph, organizationId, webPage } from "@/lib/schema"
import { SITE_URL } from "@/lib/site"
import { pageMetadata } from "@/lib/seo"
import { getShell } from "@/lib/wp/content"
import { getContactPage } from "@/lib/wp/pages"

export const revalidate = 60

type SearchParams = {
  type?: string | string[]
  interest?: string | string[]
}

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value
}

export async function generateMetadata(): Promise<Metadata> {
  const page = await getContactPage()
  return pageMetadata(page.seo)
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const [page, shell, params] = await Promise.all([getContactPage(), getShell(), searchParams])

  return (
    <SiteShell>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        copy={page.hero.copy}
        image={page.hero.image.url}
        alt={page.hero.image.alt}
      />
      <section className="inner-section contact">
        <div className="container contact-grid">
          <div>
            {page.intro.eyebrow ? <p className="eyebrow">{page.intro.eyebrow}</p> : null}
            <h2>{page.intro.heading}</h2>
            {page.intro.copy ? <p>{page.intro.copy}</p> : null}
            <div className="contact-cards">
              {shell.site.phone ? (
                <a
                  href={`tel:${shell.site.phone}`}
                  {...trackAttrs({
                    event: "phone_click",
                    buttonName: "Call us",
                    buttonId: "contact-phone",
                    buttonLocation: "Contact details",
                  })}
                >
                  <small>Call us</small>
                  <b>{shell.site.phoneDisplay || shell.site.phone}</b>
                </a>
              ) : null}
              {shell.site.email ? (
                <a
                  href={`mailto:${shell.site.email}`}
                  {...trackAttrs({
                    event: "email_click",
                    buttonName: "Email us",
                    buttonId: "contact-email",
                    buttonLocation: "Contact details",
                  })}
                >
                  <small>Email us</small>
                  <b>{shell.site.email}</b>
                </a>
              ) : null}
              {shell.site.addressShort ? (
                <div>
                  <small>Visit us</small>
                  <b>{shell.site.addressShort}</b>
                </div>
              ) : null}
            </div>
          </div>
          <ContactForm
            initialType={first(params.type)}
            initialInterest={first(params.interest) ?? ""}
            enquiryTypes={shell.site.enquiryTypes}
            whatsapp={shell.site.whatsapp}
          />
        </div>
      </section>
      <PageSchema
        schema={page.seo.schema}
        fallback={jsonGraph(
          webPage({
            name: page.seo.title,
            path: page.seo.path,
            description: page.seo.description,
            type: "ContactPage",
          }),
          breadcrumb([
            { name: "Home", path: "/" },
            { name: page.hero.title || "Contact", path: page.seo.path },
          ]),
          {
            "@type": "ContactPage",
            name: page.hero.title || "Contact",
            url: `${SITE_URL}${page.seo.path}`,
            mainEntity: { "@id": organizationId },
          },
        )}
      />
    </SiteShell>
  )
}
