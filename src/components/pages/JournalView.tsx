import Link from "next/link"
import { trackAttrs, trackId } from "@/lib/analytics"
import { breadcrumb, jsonGraph, webPage } from "@/lib/schema"
import { SITE_URL } from "@/lib/site"
import { ArrowRightIcon } from "@/components/icons"
import { CoverImage } from "@/components/CoverImage"
import { PageSchema } from "@/components/JsonLd"
import { PageHero } from "@/components/PageHero"
import { SiteShell } from "@/components/SiteShell"
import type { JournalPageContent } from "@/lib/wp/pages"

export function JournalView({ page }: { page: JournalPageContent }) {
  return (
    <SiteShell>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        copy={page.hero.copy}
        image={page.hero.image.url}
        alt={page.hero.image.alt}
      />
      <section className="inner-section journal-page">
        <div className="container">
          {page.entries.map((entry) => (
            <article className="featured-post" key={entry.slug}>
              <Link
                className="featured-post-image"
                href={`/${entry.slug}/`}
                {...trackAttrs({
                  buttonName: entry.title,
                  buttonId: trackId("journal-card-image", entry.slug),
                  buttonLocation: "Travel journal",
                })}
              >
                <CoverImage
                  src={entry.image.url}
                  alt={entry.image.alt || entry.title}
                  sizes="(max-width: 900px) 100vw, 640px"
                />
              </Link>
              <div>
                {entry.kicker ? <p className="eyebrow">{entry.kicker}</p> : null}
                <time dateTime={entry.date}>{entry.dateLabel}</time>
                <h2>
                  <Link
                    href={`/${entry.slug}/`}
                    {...trackAttrs({
                      buttonName: entry.title,
                      buttonId: trackId("journal-card-title", entry.slug),
                      buttonLocation: "Travel journal",
                    })}
                  >
                    {entry.title}
                  </Link>
                </h2>
                {entry.excerpt ? <p>{entry.excerpt}</p> : null}
                <Link
                  href={`/${entry.slug}/`}
                  className="underlink dark"
                  {...trackAttrs({
                    buttonName: "Read the full guide",
                    buttonId: trackId("journal-card-read", entry.slug),
                    buttonLocation: "Travel journal",
                  })}
                >
                  Read the full guide <ArrowRightIcon size={16} />
                </Link>
              </div>
            </article>
          ))}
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
              type: "Blog",
            }),
            blogPost: page.entries.map((entry) => ({
              "@type": "BlogPosting",
              headline: entry.title,
              datePublished: entry.date,
              url: `${SITE_URL}/${entry.slug}/`,
            })),
          },
          breadcrumb([
            { name: "Home", path: "/" },
            { name: page.hero.title || "Travel journal", path: page.seo.path },
          ]),
        )}
      />
    </SiteShell>
  )
}
