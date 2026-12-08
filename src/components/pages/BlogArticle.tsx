import Link from "next/link"
import { CmsLink } from "@/components/CmsLink"
import { trackAttrs } from "@/lib/analytics"
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons"
import { CoverImage } from "@/components/CoverImage"
import { PageSchema } from "@/components/JsonLd"
import { SiteShell } from "@/components/SiteShell"
import { prepareHtml } from "@/lib/html"
import { breadcrumb, jsonGraph, organizationId, webPage } from "@/lib/schema"
import { SITE_NAME, SITE_URL } from "@/lib/site"
import type { JournalArticle } from "@/lib/wp/pages"

export function BlogArticle({ article }: { article: JournalArticle }) {
  const path = `/${article.slug}/`

  return (
    <SiteShell>
      <section className="article-hero">
        <CoverImage src={article.image.url} alt={article.image.alt || article.title} priority sizes="100vw" />
        <div className="shade" />
        <div className="container">
          <Link
            href="/blogs/"
            className="article-back"
            {...trackAttrs({
              buttonName: "Travel journal",
              buttonId: "article-back",
              buttonLocation: "Article hero",
            })}
          >
            <ArrowLeftIcon size={16} /> Travel journal
          </Link>
          {article.kicker ? <p className="eyebrow light">{article.kicker}</p> : null}
          <h1>{article.title}</h1>
          <time dateTime={article.date}>Published {article.dateLabel}</time>
        </div>
      </section>
      <section className="article-layout">
        <article className="article-content" dangerouslySetInnerHTML={{ __html: prepareHtml(article.contentHtml) }} />
        <aside>
          {article.sidebar.eyebrow ? <p className="eyebrow">{article.sidebar.eyebrow}</p> : null}
          {article.sidebar.title ? <h2>{article.sidebar.title}</h2> : null}
          {article.sidebar.copy ? <p>{article.sidebar.copy}</p> : null}
          {article.sidebar.ctaLabel ? (
            <CmsLink
              className="button"
              href={article.sidebar.ctaUrl}
              tracking={{
                buttonName: article.sidebar.ctaLabel,
                buttonId: "article-sidebar-cta",
                buttonLocation: "Article sidebar",
              }}
            >
              {article.sidebar.ctaLabel} <ArrowRightIcon size={16} />
            </CmsLink>
          ) : null}
        </aside>
      </section>
      <PageSchema
        schema={article.seo.schema}
        fallback={jsonGraph(
          {
            ...webPage({
              name: article.title,
              path,
              description: article.excerpt,
              type: "BlogPosting",
            }),
            headline: article.title,
            datePublished: article.date,
            dateModified: article.date,
            image: article.image.url,
            mainEntityOfPage: { "@id": `${SITE_URL}${path}#webpage` },
            isPartOf: { "@id": `${SITE_URL}/blogs/#webpage` },
            author: { "@id": organizationId },
            publisher: {
              "@type": "Organization",
              "@id": organizationId,
              name: SITE_NAME,
              logo: {
                "@type": "ImageObject",
                url: `${SITE_URL}/brand/namaste-india-24-logo.webp`,
              },
            },
          },
          breadcrumb([
            { name: "Home", path: "/" },
            { name: "Travel journal", path: "/blogs/" },
            { name: article.title, path },
          ]),
        )}
      />
    </SiteShell>
  )
}
