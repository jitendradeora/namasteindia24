"use client"

import { useEffect, useRef, useState } from "react"
import { publicLabel, pushToDataLayer, trackAttrs } from "@/lib/analytics"
import { CoverImage } from "./CoverImage"
import { CloseIcon } from "./icons"

export function GalleryGrid({ images }: { images: { src: string; alt: string }[] }) {
  const [selected, setSelected] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (selected === null) return
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null)
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()
    window.addEventListener("keydown", close)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener("keydown", close)
    }
  }, [selected])

  return (
    <>
      <section className="inner-section gallery-section">
        <div className="container gallery-grid">
          {images.map((item, index) => (
            <button
              className={`gallery-item${index === 0 || index === 5 ? " wide" : ""}`}
              key={item.src}
              type="button"
              onClick={() => setSelected(index)}
              aria-label={`Open ${item.alt}`}
              {...trackAttrs({
                buttonName: publicLabel(item.alt, 80) || `Gallery image ${index + 1}`,
                buttonId: `gallery-image-${index + 1}`,
                buttonLocation: "Gallery",
              })}
            >
              <CoverImage
                src={item.src}
                alt={item.alt}
                sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw"
              />
              <span>
                <small>{String(index + 1).padStart(2, "0")}</small>
                {item.alt}
              </span>
            </button>
          ))}
        </div>
      </section>
      {selected !== null ? (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={images[selected].alt}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              pushToDataLayer("button_click", {
                button_name: "Close image",
                button_id: "gallery-lightbox",
                button_location: "Gallery lightbox",
              })
            }
            setSelected(null)
          }}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={() => setSelected(null)}
            aria-label="Close image"
            className="gallery-close"
            {...trackAttrs({
              buttonName: "Close image",
              buttonId: "gallery-close",
              buttonLocation: "Gallery lightbox",
            })}
          >
            <CloseIcon size={22} />
          </button>
          <figure onClick={(event) => event.stopPropagation()}>
            <div className="lightbox-frame">
              <CoverImage
                src={images[selected].src}
                alt={images[selected].alt}
                sizes="(max-width: 1100px) 100vw, 1100px"
              />
            </div>
            <figcaption>{images[selected].alt}</figcaption>
          </figure>
        </div>
      ) : null}
    </>
  )
}
