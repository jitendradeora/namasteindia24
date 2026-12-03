import Link from "next/link"
import { breadcrumb, jsonGraph, webPage } from "@/lib/schema"
import { ArrowRightIcon } from "@/components/icons"
import { CoverImage } from "@/components/CoverImage"
import { JsonLd } from "@/components/JsonLd"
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
              <Link className="featured-post-image" href={`/${entry.slug}/`}>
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
                  <Link href={`/${entry.slug}/`}>{entry.title}</Link>
                </h2>
                {entry.excerpt ? <p>{entry.excerpt}</p> : null}
                <Link href={`/${entry.slug}/`} className="underlink dark">
                  Read the full guide <ArrowRightIcon size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <JsonLd
        data={jsonGraph(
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
              url: `https://namasteindia24.com/${entry.slug}/`,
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
