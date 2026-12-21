import Link from "next/link"
import { trackAttrs } from "@/lib/analytics"
import { breadcrumb, jsonGraph, organizationId, webPage } from "@/lib/schema"
import { SITE_URL } from "@/lib/site"
import { euroAmount, type CmsTour } from "@/lib/wp/tours"
import { slugifyParam } from "@/lib/wp/urls"
import { ArrowRightIcon, CheckIcon, CloseIcon } from "@/components/icons"
import { DayAccordion } from "@/components/DayAccordion"
import { PageSchema } from "@/components/JsonLd"
import { PageHero } from "@/components/PageHero"
import { SiteShell } from "@/components/SiteShell"

function FactLine({ text }: { text: string }) {
  const split = text.indexOf(":")
  if (split < 1 || split > 48) return text
  return (
    <>
      <b>{text.slice(0, split)}</b>
      {text.slice(split)}
    </>
  )
}

function absoluteUrl(url: string) {
  if (/^https?:\/\//i.test(url)) return url
  return `${SITE_URL}${url.startsWith("/") ? url : `/${url}`}`
}

export function TourView({ tour }: { tour: CmsTour }) {
  const parent =
    tour.category && tour.categoryPath !== "/"
      ? { name: tour.category, path: tour.categoryPath }
      : null
  const hasFare = tour.included.length > 0 || tour.excluded.length > 0
  const hasNotes = tour.documents.length > 0 || tour.seasons.length > 0 || tour.seasonNotes.length > 0

  return (
    <SiteShell>
      <PageHero
        eyebrow={`${tour.days} days · Small group or private`}
        title={tour.title}
        copy={tour.intro}
        image={tour.hero}
        alt={tour.heroAlt}
      />
      <section className="tour-facts">
        <div className="container">
          <div>
            <small>Duration</small>
            <b>{tour.days} days</b>
          </div>
          <div>
            <small>From / person</small>
            <b>{tour.price}</b>
          </div>
          {tour.groupSize ? (
            <div>
              <small>Group size</small>
              <b>{tour.groupSize}</b>
            </div>
          ) : null}
          {tour.travelStyle ? (
            <div>
              <small>Travel style</small>
              <b>{tour.travelStyle}</b>
            </div>
          ) : null}
        </div>
      </section>
      <section className="inner-section">
        <div className="container inner-split">
          <div>
            <p className="eyebrow">The journey</p>
            <h2>A route rich in contrast</h2>
          </div>
          <div className="rich-copy">
            <p>{tour.intro}</p>
            {tour.route ? (
              <div className="route-line">
                <small>Route</small>
                <b>{tour.route}</b>
              </div>
            ) : null}
          </div>
        </div>
      </section>
      {tour.itinerary.length > 0 ? (
        <section className="inner-section live-itinerary" id="itinerary">
          <div className="container">
            <div className="inner-heading">
              <div>
                <p className="eyebrow">Travel description</p>
                <h2>Day-by-Day Itinerary</h2>
              </div>
            </div>
            <DayAccordion sections={tour.itinerary} tourName={tour.name} />
          </div>
        </section>
      ) : null}
      {hasFare ? (
        <section className="fare">
          <div className="container fare-grid">
            <article>
              <p className="eyebrow light">What’s included</p>
              <h2>Inclusive</h2>
              <ul className="fare-list inclusive-list">
                {tour.included.map((item) => (
                  <li key={item}>
                    <CheckIcon size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article className="exclusive-card">
              <p className="eyebrow">Not included</p>
              <h2>Exclusive</h2>
              <ul className="fare-list">
                {tour.excluded.map((item) => (
                  <li key={item}>
                    <CloseIcon size={14} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {tour.extras.length > 0 ? (
                <>
                  <p className="fare-extra">Extra</p>
                  <ul className="fare-list">
                    {tour.extras.map((item) => (
                      <li key={item}>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
            </article>
          </div>
        </section>
      ) : null}
      {hasNotes || tour.healthNote ? (
        <section className="journey-notes">
          <div className="container notes-grid">
            {tour.documents.length > 0 ? (
              <article>
                <p className="eyebrow">Travel documents & money</p>
                <h2>Before you go</h2>
                <ul>
                  {tour.documents.map((item) => (
                    <li key={item}>
                      <FactLine text={item} />
                    </li>
                  ))}
                </ul>
              </article>
            ) : null}
            {tour.seasons.length > 0 || tour.seasonNotes.length > 0 ? (
              <article>
                <p className="eyebrow">Seasons & climate</p>
                <h2>When to travel</h2>
                <ul>
                  {tour.seasons.map((item) => (
                    <li key={item}>
                      <FactLine text={item} />
                    </li>
                  ))}
                </ul>
                {tour.seasonNotes.map((note) => (
                  <p key={note}>{note}</p>
                ))}
              </article>
            ) : null}
          </div>
          {tour.healthNote ? (
            <div className="container">
              <p className="health-note">
                <b>Health.</b> {tour.healthNote}
              </p>
            </div>
          ) : null}
        </section>
      ) : null}
      <section className="book-strip">
        <div className="container">
          <div>
            <p className="eyebrow">Ready when you are</p>
            <h2>Make this journey yours</h2>
          </div>
          <Link
            className="button"
            href={`/contact-us/?type=tour-enquiry&interest=${encodeURIComponent(slugifyParam(tour.name))}`}
            {...trackAttrs({
              buttonName: "Talk to a local expert",
              buttonId: "tour-enquiry",
              buttonLocation: "Tour booking bar",
              tourName: tour.name,
            })}
          >
            Talk to a local expert <ArrowRightIcon size={16} />
          </Link>
        </div>
      </section>
      <PageSchema
        schema={tour.seo.schema}
        fallback={jsonGraph(
          webPage({ name: tour.title, path: tour.path, description: tour.description }),
          breadcrumb([
            { name: "Home", path: "/" },
            ...(parent ? [parent] : []),
            { name: tour.name, path: tour.path },
          ]),
          {
            "@type": "TouristTrip",
            name: tour.title,
            description: tour.intro,
            url: `${SITE_URL}${tour.path}`,
            image: absoluteUrl(tour.hero),
            touristType: "Small group and private cultural travellers",
            itinerary: {
              "@type": "ItemList",
              numberOfItems: tour.itinerary.length,
              itemListElement: tour.itinerary.map((section, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: section.summary,
                description: section.paragraphs[0] ?? "",
              })),
            },
            offers: {
              "@type": "Offer",
              priceCurrency: "EUR",
              price: euroAmount(tour.price),
              availability: "https://schema.org/InStock",
              url: `${SITE_URL}${tour.path}`,
            },
            provider: { "@id": organizationId },
          },
        )}
      />
    </SiteShell>
  )
}
