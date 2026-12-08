import { CoverImage } from "@/components/CoverImage"
import { NewsletterForm } from "@/components/NewsletterForm"
import { FaqList } from "@/components/FaqList"
import { PageSchema } from "@/components/JsonLd"
import { SiteShell } from "@/components/SiteShell"
import { TourCard } from "@/components/TourCard"
import { CmsLink } from "@/components/CmsLink"
import {
  ArrowRightIcon,
  CrosshairIcon,
  DiamondIcon,
  StarRating,
  SupportIcon,
  TargetIcon,
} from "@/components/icons"
import { breadcrumb, jsonGraph, webPage } from "@/lib/schema"
import { SITE_URL } from "@/lib/site"
import type { HomePageContent } from "@/lib/wp/content"

const benefitIcons = {
  crosshair: CrosshairIcon,
  support: SupportIcon,
  diamond: DiamondIcon,
  target: TargetIcon,
}

export function HomePage({ home, whatsapp }: { home: HomePageContent; whatsapp: string }) {
  const faqItems = home.faq.items.map((item) => [item.question, item.answer] as const)

  return (
    <SiteShell variant="home">
      <section className="hero" id="home">
        {home.hero.image ? (
          <CoverImage
            src={home.hero.image.url}
            alt={home.hero.image.alt}
            priority
            quality={65}
            className="hero-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 100vw, 1600px"
          />
        ) : null}
        <div className="shade" />
        <div className="container hero-content">
          {home.hero.eyebrow ? <p className="eyebrow light">{home.hero.eyebrow}</p> : null}
          <h1>
            {home.hero.title}
            {home.hero.titleLine2 ? (
              <>
                <br />
                {home.hero.titleLine2}
              </>
            ) : null}
          </h1>
          {home.hero.copy ? <p className="lead">{home.hero.copy}</p> : null}
          <div className="hero-actions">
            {home.hero.primaryCta.label ? (
              <CmsLink
                className="button"
                href={home.hero.primaryCta.href}
                tracking={{
                  buttonName: home.hero.primaryCta.label,
                  buttonId: "home-hero-primary",
                  buttonLocation: "Homepage hero",
                }}
              >
                {home.hero.primaryCta.label} <ArrowRightIcon size={16} />
              </CmsLink>
            ) : null}
            {home.hero.secondaryCta.label ? (
              <CmsLink
                className="underlink"
                href={home.hero.secondaryCta.href}
                tracking={{
                  buttonName: home.hero.secondaryCta.label,
                  buttonId: "home-hero-secondary",
                  buttonLocation: "Homepage hero",
                }}
              >
                {home.hero.secondaryCta.label} <ArrowRightIcon size={16} />
              </CmsLink>
            ) : null}
          </div>
          <div className="proof">
            {home.hero.proof.map((item) => (
              <div key={`${item.value}-${item.label}`}>
                <b>{item.value}</b>
                <span>
                  {item.showStars ? <StarRating size={10} /> : null}
                  <small>{item.label}</small>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section intro" id="about">
        <div className="container split">
          <div>
            {home.intro.eyebrow ? <p className="eyebrow">{home.intro.eyebrow}</p> : null}
            <h2>{home.intro.heading}</h2>
          </div>
          <div className="copy">
            {home.intro.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {home.intro.linkLabel ? (
              <CmsLink
                className="underlink dark"
                href={home.intro.linkUrl}
                tracking={{
                  buttonName: home.intro.linkLabel,
                  buttonId: "home-intro-link",
                  buttonLocation: "Homepage introduction",
                }}
              >
                {home.intro.linkLabel} <ArrowRightIcon size={16} />
              </CmsLink>
            ) : null}
          </div>
        </div>
      </section>

      <section className="section tours" id="tours">
        <div className="container">
          <div className="heading">
            <div>
              {home.toursHeading.eyebrow ? <p className="eyebrow">{home.toursHeading.eyebrow}</p> : null}
              <h2>{home.toursHeading.heading}</h2>
            </div>
            {home.toursHeading.copy ? <p>{home.toursHeading.copy}</p> : null}
          </div>
          <div className="tour-grid">
            {home.tours.map((tour) => (
              <TourCard key={tour.slug} tour={tour} showPerPerson location="Homepage tours" />
            ))}
          </div>
        </div>
      </section>

      <section className="why">
        <div className="container split">
          <div>
            {home.why.eyebrow ? <p className="eyebrow light">{home.why.eyebrow}</p> : null}
            <h2>
              {home.why.heading}
              {home.why.headingLine2 ? (
                <>
                  <br />
                  {home.why.headingLine2}
                </>
              ) : null}
            </h2>
            {home.why.copy ? <p className="soft">{home.why.copy}</p> : null}
          </div>
          <div className="benefits">
            {home.why.benefits.map((benefit) => {
              const Icon = benefitIcons[benefit.icon]
              return (
                <article key={benefit.title}>
                  <span className="benefit-icon">
                    <Icon size={26} />
                  </span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.copy}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section reviews" id="reviews">
        <div className="container">
          <div className="heading center">
            <div>
              {home.reviews.eyebrow ? <p className="eyebrow">{home.reviews.eyebrow}</p> : null}
              <h2>{home.reviews.heading}</h2>
            </div>
          </div>
          <div className="review-grid">
            {home.reviews.items.map((review) => (
              <blockquote key={review.name}>
                <StarRating />
                <p>“{review.quote}”</p>
                <footer>
                  <b>{review.name}</b>
                  <small>{review.trip}</small>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="section faqs">
        <div className="container faq-grid">
          <div>
            {home.faq.eyebrow ? <p className="eyebrow">{home.faq.eyebrow}</p> : null}
            <h2>{home.faq.heading}</h2>
            {home.faq.copy ? <p className="soft">{home.faq.copy}</p> : null}
            {home.faq.linkLabel ? (
              <CmsLink
                className="underlink dark"
                href={home.faq.linkUrl}
                tracking={{
                  buttonName: home.faq.linkLabel,
                  buttonId: "home-faq-link",
                  buttonLocation: "Homepage FAQ",
                }}
              >
                {home.faq.linkLabel} <ArrowRightIcon size={16} />
              </CmsLink>
            ) : null}
          </div>
          <FaqList items={faqItems} variant="home" />
        </div>
      </section>

      <section className="final-cta">
        {home.closing.image ? (
          <CoverImage src={home.closing.image.url} alt={home.closing.image.alt} sizes="100vw" />
        ) : null}
        <div className="shade" />
        <div className="container">
          {home.closing.eyebrow ? <p className="eyebrow light">{home.closing.eyebrow}</p> : null}
          <h2>
            {home.closing.heading}
            {home.closing.headingLine2 ? (
              <>
                <br />
                {home.closing.headingLine2}
              </>
            ) : null}
          </h2>
          {home.closing.copy ? <p>{home.closing.copy}</p> : null}
          {home.closing.buttonLabel ? (
            <CmsLink
              className="button"
              href={home.closing.buttonUrl}
              tracking={{
                buttonName: home.closing.buttonLabel,
                buttonId: "home-closing-cta",
                buttonLocation: "Homepage closing",
              }}
            >
              {home.closing.buttonLabel} <ArrowRightIcon size={16} />
            </CmsLink>
          ) : null}
        </div>
      </section>
      <NewsletterForm
        eyebrow={home.newsletter.eyebrow}
        heading={home.newsletter.heading}
        copy={home.newsletter.copy}
        whatsapp={whatsapp}
      />
      <PageSchema
        schema={home.seo.schema}
        fallback={jsonGraph(
          webPage({
            name: home.seo.title,
            path: "/",
            description: home.seo.description,
          }),
          breadcrumb([{ name: "Home", path: "/" }]),
          {
            "@type": "ItemList",
            name: home.toursHeading.heading || "Journeys",
            itemListElement: home.tours.map((tour, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: tour.name,
              url: `${SITE_URL}/${tour.slug}/`,
            })),
          },
          {
            "@type": "FAQPage",
            mainEntity: home.faq.items.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: { "@type": "Answer", text: item.answer },
            })),
          },
          ...home.reviews.items.map((review) => ({
            "@type": "Review",
            author: { "@type": "Person", name: review.name },
            reviewBody: review.quote,
            reviewRating: {
              "@type": "Rating",
              ratingValue: "5",
              bestRating: "5",
            },
            itemReviewed: { "@id": `${SITE_URL}/#organization` },
          })),
        )}
      />
    </SiteShell>
  )
}
