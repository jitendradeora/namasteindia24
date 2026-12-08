import type { Metadata } from "next"
import { GalleryGrid } from "@/components/GalleryGrid"
import { PageSchema } from "@/components/JsonLd"
import { PageHero } from "@/components/PageHero"
import { SiteShell } from "@/components/SiteShell"
import { breadcrumb, jsonGraph, webPage } from "@/lib/schema"
import { pageMetadata } from "@/lib/seo"
import { SITE_URL } from "@/lib/site"
import { getGalleryPage } from "@/lib/wp/pages"

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const page = await getGalleryPage()
  return pageMetadata(page.seo)
}

export default async function GalleryPage() {
  const page = await getGalleryPage()

  return (
    <SiteShell>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        copy={page.hero.copy}
        image={page.hero.image.url}
        alt={page.hero.image.alt}
      />
      <section className="gallery-intro">
        <div className="container">
          <div>
            {page.intro.eyebrow ? <p className="eyebrow">{page.intro.eyebrow}</p> : null}
            <h2>{page.intro.heading}</h2>
          </div>
          {page.intro.copy ? <p>{page.intro.copy}</p> : null}
        </div>
      </section>
      <GalleryGrid images={page.images} />
      <PageSchema
        schema={page.seo.schema}
        fallback={jsonGraph(
          webPage({
            name: page.seo.title,
            path: page.seo.path,
            description: page.seo.description,
            type: "ImageGallery",
          }),
          breadcrumb([
            { name: "Home", path: "/" },
            { name: page.hero.title || "Gallery", path: page.seo.path },
          ]),
          {
            "@type": "ImageGallery",
            name: page.hero.title || "Travel gallery",
            description: page.seo.description,
            url: `${SITE_URL}${page.seo.path}`,
            image: page.images.map((item) => ({
              "@type": "ImageObject",
              contentUrl: item.src,
              name: item.alt,
            })),
          },
        )}
      />
    </SiteShell>
  )
}
