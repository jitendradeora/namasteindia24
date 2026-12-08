import type { Metadata } from "next"
import { CmsLink } from "@/components/CmsLink"
import { FaqList } from "@/components/FaqList"
import { PageSchema } from "@/components/JsonLd"
import { PageHero } from "@/components/PageHero"
import { SiteShell } from "@/components/SiteShell"
import { ArrowRightIcon } from "@/components/icons"
import { breadcrumb, jsonGraph, webPage } from "@/lib/schema"
import { pageMetadata } from "@/lib/seo"
import { getFaqPage } from "@/lib/wp/pages"

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const page = await getFaqPage()
  return pageMetadata(page.seo)
}

export default async function FaqPage() {
  const page = await getFaqPage()
  const items = page.items.map((item) => [item.question, item.answer] as const)

  return (
    <SiteShell>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        copy={page.hero.copy}
        image={page.hero.image.url}
        alt={page.hero.image.alt}
      />
      <section className="inner-section faq-page">
        <div className="container faq-page-grid">
          <div>
            {page.intro.eyebrow ? <p className="eyebrow">{page.intro.eyebrow}</p> : null}
            <h2>{page.intro.heading}</h2>
            {page.intro.copy ? <p>{page.intro.copy}</p> : null}
            {page.intro.buttonLabel ? (
              <CmsLink
                className="button"
                href={page.intro.buttonUrl}
                tracking={{
                  buttonName: page.intro.buttonLabel,
                  buttonId: "faq-cta",
                  buttonLocation: "FAQ introduction",
                }}
              >
                {page.intro.buttonLabel} <ArrowRightIcon size={16} />
              </CmsLink>
            ) : null}
          </div>
          <FaqList items={items} variant="page" />
        </div>
      </section>
      <PageSchema
        schema={page.seo.schema}
        fallback={jsonGraph(
          {
            ...webPage({
              name: page.seo.title,
              path: page.seo.path,
              description: page.seo.description,
              type: "FAQPage",
            }),
            mainEntity: page.items.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: { "@type": "Answer", text: item.answer },
            })),
          },
          breadcrumb([
            { name: "Home", path: "/" },
            { name: page.hero.title || "FAQs", path: page.seo.path },
          ]),
        )}
      />
    </SiteShell>
  )
}
