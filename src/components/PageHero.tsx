import { CoverImage } from "./CoverImage"

export function PageHero({
  eyebrow,
  title,
  copy,
  image,
  alt = "",
}: {
  eyebrow: string
  title: string
  copy?: string
  image: string
  alt?: string
}) {
  return (
    <section className="page-hero">
      <CoverImage
        src={image}
        alt={alt}
        priority
        quality={65}
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 100vw, 1600px"
      />
      <div className="shade" />
      <div className="container">
        <p className="eyebrow light">{eyebrow}</p>
        <h1>{title}</h1>
        {copy ? <p>{copy}</p> : null}
      </div>
    </section>
  )
}
