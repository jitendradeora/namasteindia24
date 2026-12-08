import { breadcrumb, jsonGraph, webPage } from "@/lib/schema"
import { SITE_URL } from "@/lib/site"
import type { TourCategoryPage } from "@/lib/wp/tours"
import { PageSchema } from "@/components/JsonLd"
import { PageHero } from "@/components/PageHero"
import { SiteShell } from "@/components/SiteShell"
import { TourCard } from "@/components/TourCard"

export function ListingView({ page }: { page: TourCategoryPage }) {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Handpicked journeys"
        title={page.heading}
        copy={page.description}
        image={page.image}
        alt={page.imageAlt}
      />
      <section className="inner-section">
        <div className="container">
          <div className="inner-heading">
            <div>
              <p className="eyebrow">Handpicked travel</p>
              <h2>Travel deeper, not faster</h2>
            </div>
            <p>Book an itinerary as shown or tailor it around your own pace and interests.</p>
          </div>
          <div className="tour-grid">
            {page.tours.map((tour) => (
              <TourCard key={tour.slug} tour={tour} location={`${page.name} listing`} />
            ))}
          </div>
        </div>
      </section>
      <PageSchema
        schema={page.seo.schema}
        fallback={jsonGraph(
          webPage({ name: page.name, path: page.path, description: page.description }),
          breadcrumb([
            { name: "Home", path: "/" },
            { name: page.name, path: page.path },
          ]),
          {
            "@type": "ItemList",
            name: page.name,
            itemListElement: page.tours.map((tour, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: tour.name,
              url: `${SITE_URL}/${tour.slug}/`,
            })),
          },
        )}
      />
    </SiteShell>
  )
}
