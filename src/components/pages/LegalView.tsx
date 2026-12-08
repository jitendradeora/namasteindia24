import Link from "next/link"
import { CmsLink } from "@/components/CmsLink"
import { trackAttrs, trackIdFromHref } from "@/lib/analytics"
import { PageSchema } from "@/components/JsonLd"
import { PageHero } from "@/components/PageHero"
import { SiteShell } from "@/components/SiteShell"
import { prepareHtml } from "@/lib/html"
import { breadcrumb, jsonGraph, webPage } from "@/lib/schema"
import { getShell } from "@/lib/wp/content"
import type { LegalPageContent } from "@/lib/wp/pages"

export async function LegalView({ page }: { page: LegalPageContent }) {
  const shell = await getShell()

  return (
    <SiteShell>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        copy={page.hero.copy}
        image={page.hero.image.url}
        alt={page.hero.image.alt}
      />
      <section className="inner-section legal-page">
        <div className="container legal-layout">
          <aside>
            <p className="eyebrow">Legal information</p>
            {shell.legal.map((link) => (
              <CmsLink
                key={`${link.label}-${link.href}`}
                href={link.href}
                tracking={{
                  buttonName: link.label,
                  buttonId: trackIdFromHref("legal-nav", link.href),
                  buttonLocation: "Legal sidebar",
                }}
              >
                {link.label}
              </CmsLink>
            ))}
            <Link
              href="/contact-us/"
              {...trackAttrs({
                buttonName: "Contact us",
                buttonId: "legal-contact",
                buttonLocation: "Legal sidebar",
              })}
            >
              Contact us
            </Link>
          </aside>
          <article className="prose" dangerouslySetInnerHTML={{ __html: prepareHtml(page.html) }} />
        </div>
      </section>
      <PageSchema
        schema={page.seo.schema}
        fallback={jsonGraph(
          webPage({ name: page.seo.title, path: page.seo.path, description: page.seo.description }),
          breadcrumb([
            { name: "Home", path: "/" },
            { name: page.hero.title, path: page.seo.path },
          ]),
        )}
      />
    </SiteShell>
  )
}
