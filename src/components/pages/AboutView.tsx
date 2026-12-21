import { CmsLink } from "@/components/CmsLink"
import { ArrowRightIcon } from "@/components/icons"
import { PageSchema } from "@/components/JsonLd"
import { PageHero } from "@/components/PageHero"
import { SiteShell } from "@/components/SiteShell"
import { breadcrumb, jsonGraph, organizationId, webPage } from "@/lib/schema"
import { SITE_URL } from "@/lib/site"
import type { AboutPage, FounderPage } from "@/lib/wp/pages"

export function AboutView({ page }: { page: AboutPage }) {
  return (
    <SiteShell>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        copy={page.hero.copy}
        image={page.hero.image.url}
        alt={page.hero.image.alt}
      />
      <section className="inner-section">
        <div className="container inner-split">
          <div>
            {page.story.eyebrow ? <p className="eyebrow">{page.story.eyebrow}</p> : null}
            <h2>{page.story.heading}</h2>
          </div>
          <div className="rich-copy">
            {page.story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
      <section className="values">
        <div className="container">
          {page.benefitEyebrow ? <p className="eyebrow light">{page.benefitEyebrow}</p> : null}
          <h2>{page.benefitHeading}</h2>
          <div className="value-grid benefit-grid">
            {page.benefits.map((benefit, index) => (
              <article key={benefit}>
                <b>{String(index + 1).padStart(2, "0")}</b>
                <h3>{benefit}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="inner-section about-mission">
        <div className="container inner-split">
          <div>
            {page.mission.eyebrow ? <p className="eyebrow">{page.mission.eyebrow}</p> : null}
            <h2>{page.mission.heading}</h2>
          </div>
          <div className="rich-copy">
            {page.mission.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
      <section className="about-principles">
        <div className="container">
          {page.principles.eyebrow ? <p className="eyebrow">{page.principles.eyebrow}</p> : null}
          <ul className="principle-list">
            {page.principles.items.map((principle) => (
              <li key={principle}>{principle}</li>
            ))}
          </ul>
          {page.principles.copy ? <p>{page.principles.copy}</p> : null}
        </div>
      </section>
      <section className="inner-section">
        <div className="container inner-split">
          <div>
            {page.why.eyebrow ? <p className="eyebrow">{page.why.eyebrow}</p> : null}
            <h2>{page.why.heading}</h2>
            {page.why.aside ? <p className="about-aside">{page.why.aside}</p> : null}
          </div>
          <div>
            {page.why.statsEyebrow ? <p className="eyebrow">{page.why.statsEyebrow}</p> : null}
            <div className="about-stats">
              {page.why.stats.map((stat) => (
                <article key={stat.label}>
                  <b>{stat.figure}</b>
                  <span>{stat.label}</span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="book-strip">
        <div className="container">
          <div>
            {page.cta.eyebrow ? <p className="eyebrow">{page.cta.eyebrow}</p> : null}
            <h2>{page.cta.heading}</h2>
            {page.cta.copy ? <p>{page.cta.copy}</p> : null}
          </div>
          {page.cta.buttonLabel ? (
            <CmsLink
              className="button"
              href={page.cta.buttonUrl}
              tracking={{
                buttonName: page.cta.buttonLabel,
                buttonId: "about-cta",
                buttonLocation: "About closing",
              }}
            >
              {page.cta.buttonLabel} <ArrowRightIcon size={16} />
            </CmsLink>
          ) : null}
        </div>
      </section>
      <PageSchema
        schema={page.seo.schema}
        fallback={jsonGraph(
          webPage({
            name: page.seo.title,
            path: page.seo.path,
            description: page.seo.description,
            type: "AboutPage",
          }),
          breadcrumb([
            { name: "Home", path: "/" },
            { name: page.hero.title || "About Us", path: page.seo.path },
          ]),
        )}
      />
    </SiteShell>
  )
}

export function FounderView({ page }: { page: FounderPage }) {
  return (
    <SiteShell>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        copy={page.hero.copy || undefined}
        image={page.hero.image.url}
        alt={page.hero.image.alt}
      />
      <section className="inner-section">
        <div className="container inner-split">
          <div>
            {page.story.eyebrow ? <p className="eyebrow">{page.story.eyebrow}</p> : null}
            <h2>{page.story.heading}</h2>
          </div>
          <div className="rich-copy">
            {page.story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {page.cta.label ? (
              <CmsLink
                className="button"
                href={page.cta.url}
                tracking={{
                  buttonName: page.cta.label,
                  buttonId: "founder-cta",
                  buttonLocation: "Founder story",
                }}
              >
                {page.cta.label} <ArrowRightIcon size={16} />
              </CmsLink>
            ) : null}
          </div>
        </div>
      </section>
      <PageSchema
        schema={page.seo.schema}
        fallback={jsonGraph(
          webPage({
            name: page.seo.title,
            path: page.seo.path,
            description: page.seo.description,
            type: "ProfilePage",
          }),
          breadcrumb([
            { name: "Home", path: "/" },
            { name: page.hero.title || "Meet Sunny", path: page.seo.path },
          ]),
          {
            "@type": "Person",
            name: "Suryabhan Singh Purawat",
            alternateName: "Sunny",
            jobTitle: "Founder",
            worksFor: { "@id": organizationId },
            url: `${SITE_URL}/about-me/`,
          },
        )}
      />
    </SiteShell>
  )
}
