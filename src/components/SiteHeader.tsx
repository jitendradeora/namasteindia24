"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { usePathname } from "next/navigation"
import logo from "@/assets/namaste-india-24-logo.webp"
import { trackAttrs, trackIdFromHref } from "@/lib/analytics"
import type { MenuLink, SiteProfile } from "@/lib/wp/content"
import { ArrowRightIcon, CloseIcon, MenuIcon } from "./icons"
import { CmsLink } from "./CmsLink"

function normalize(path: string) {
  const bare = path.split(/[?#]/)[0] || "/"
  if (bare === "/") return "/"
  return bare.endsWith("/") ? bare : `${bare}/`
}

export function SiteHeader({
  variant = "inner",
  links,
  site,
}: {
  variant?: "home" | "inner"
  links: MenuLink[]
  site: SiteProfile
}) {
  const [open, setOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const pathname = usePathname()
  const current = normalize(pathname)
  const logoSrc = site.headerLogo?.url || logo
  const logoAlt = site.headerLogo?.alt || site.name

  useEffect(() => {
    const media = window.matchMedia("(max-width: 800px)")
    const onChange = () => {
      setIsMobile(media.matches)
      if (!media.matches) setOpen(false)
    }
    onChange()
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <header className={open ? "site-header menu-open" : "site-header"}>
      <button
        className={open ? "menu-backdrop show" : "menu-backdrop"}
        type="button"
        aria-label="Close menu"
        aria-hidden={open ? undefined : true}
        tabIndex={open ? 0 : -1}
        onClick={() => setOpen(false)}
        {...trackAttrs({
          buttonName: "Close menu",
          buttonId: "header-menu-backdrop",
          buttonLocation: "Header",
        })}
      />
      <div className="topbar">
        <div className="container">
          <span>{site.topbar}</span>
          {site.phone ? (
            <a
              href={`tel:${site.phone}`}
              {...trackAttrs({
                event: "phone_click",
                buttonName: "Call us",
                buttonId: "header-phone",
                buttonLocation: "Header top bar",
              })}
            >
              Call {site.phoneDisplay || site.phone} · 24/7 support
            </a>
          ) : null}
        </div>
      </div>
      <div className="container navbar">
        <CmsLink
          className="brand"
          href={variant === "home" ? "/#home" : "/"}
          label={`${site.name} home`}
          tracking={{
            buttonName: "Home",
            buttonId: "header-logo",
            buttonLocation: "Header",
          }}
        >
          <span className="brand-logo-frame">
            <Image
              src={logoSrc}
              alt={logoAlt}
              fill
              sizes="225px"
              className="brand-logo"
              loading="eager"
              fetchPriority="low"
            />
          </span>
        </CmsLink>
        <nav
          id="primary-nav"
          className={open ? "open" : ""}
          aria-label="Primary"
          inert={isMobile && !open ? true : undefined}
        >
          <div className="menu-intro">
            <p className="eyebrow light">{site.menuEyebrow}</p>
            <p>{site.menuText}</p>
          </div>
          {links.map((link) => (
            <CmsLink
              key={`${link.label}-${link.href}`}
              href={link.href}
              current={normalize(link.href) === current}
              onClick={() => setOpen(false)}
              tracking={{
                buttonName: link.label,
                buttonId: trackIdFromHref("header-nav", link.href),
                buttonLocation: "Header navigation",
              }}
            >
              {link.label}
            </CmsLink>
          ))}
          {site.headerCta.label ? (
            <CmsLink
              className="mobile-plan"
              href={site.headerCta.href}
              onClick={() => setOpen(false)}
              tracking={{
                buttonName: site.headerCta.label,
                buttonId: "header-cta-mobile",
                buttonLocation: "Header mobile menu",
              }}
            >
              {site.headerCta.label} <ArrowRightIcon size={16} />
            </CmsLink>
          ) : null}
        </nav>
        {site.headerCta.label ? (
          <CmsLink
            className="button nav-button"
            href={site.headerCta.href}
            tracking={{
              buttonName: site.headerCta.label,
              buttonId: "header-cta",
              buttonLocation: "Header",
            }}
          >
            {site.headerCta.label} <ArrowRightIcon size={16} />
          </CmsLink>
        ) : null}
        <button
          className="menu-button"
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="primary-nav"
          {...trackAttrs({
            buttonName: open ? "Close menu" : "Open menu",
            buttonId: "header-menu-toggle",
            buttonLocation: "Header",
          })}
        >
          {open ? <CloseIcon size={26} /> : <MenuIcon size={26} />}
        </button>
      </div>
    </header>
  )
}
