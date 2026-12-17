import Link from "next/link"
import { trackAttrs, trackId } from "@/lib/analytics"
import { CoverImage } from "./CoverImage"
import { ArrowRightIcon, StarIcon } from "./icons"
import type { HomeTour } from "@/lib/wp/content"
import { tourPath } from "@/lib/wp/urls"

export function TourCard({
  tour,
  showPerPerson = false,
  location,
}: {
  tour: HomeTour
  showPerPerson?: boolean
  location: string
}) {
  const href = tourPath(tour.slug)

  return (
    <article className="tour-card">
      <div className="tour-image">
        <Link
          href={href}
          aria-label={`${tour.name} travel experience`}
          {...trackAttrs({
            buttonName: `${tour.name} travel experience`,
            buttonId: trackId("tour-card-image", tour.slug),
            buttonLocation: location,
            tourName: tour.name,
          })}
        >
          <CoverImage
            src={tour.image}
            alt={tour.imageAlt}
            sizes="(max-width: 560px) 92vw, (max-width: 1000px) 46vw, 360px"
            quality={65}
          />
        </Link>
        <span>
          <StarIcon size={11} /> {tour.rating}
        </span>
      </div>
      <div className="tour-body">
        <p className="meta">
          {tour.days} days · {tour.region}
        </p>
        <h3>
          <Link
            href={href}
            {...trackAttrs({
              buttonName: tour.name,
              buttonId: trackId("tour-card-title", tour.slug),
              buttonLocation: location,
              tourName: tour.name,
            })}
          >
            {tour.name}
          </Link>
        </h3>
        <div className="tags">
          {tour.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="price">
          <p>
            <small>From</small>
            <b>{tour.listPrice}</b>
            {showPerPerson ? <span> per person</span> : null}
          </p>
          <Link
            href={href}
            aria-label={`View ${tour.name}`}
            {...trackAttrs({
              buttonName: `View ${tour.name}`,
              buttonId: trackId("tour-card-view", tour.slug),
              buttonLocation: location,
              tourName: tour.name,
            })}
          >
            <ArrowRightIcon size={16} />
          </Link>
        </div>
      </div>
    </article>
  )
}
