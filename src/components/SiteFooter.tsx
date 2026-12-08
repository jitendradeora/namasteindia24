import Image from "next/image"
import footerlogo from "@/assets/namaste-india-footer-logo.webp"
import { trackAttrs, trackIdFromHref } from "@/lib/analytics"
import type { MenuLink, SiteProfile } from "@/lib/wp/content"
import { CmsLink } from "./CmsLink"

function MenuColumn({
  title,
  links,
  location,
  idPrefix,
}: {
  title: string
  links: MenuLink[]
  location: string
  idPrefix: string
}) {
  return (
    <div>
      <p className="footer-label">{title}</p>
      {links.map((link) => (
        <CmsLink
          key={`${link.label}-${link.href}`}
          href={link.href}
          tracking={{
            buttonName: link.label,
            buttonId: trackIdFromHref(idPrefix, link.href),
            buttonLocation: location,
          }}
        >
          {link.label}
        </CmsLink>
      ))}
    </div>
  )
}

export function SiteFooter({
  explore,
  company,
  legal,
  site,
}: {
  explore: MenuLink[]
  company: MenuLink[]
  legal: MenuLink[]
  site: SiteProfile
}) {
  const logoSrc = site.footerLogo?.url || footerlogo
  const logoAlt = site.footerLogo?.alt || site.name

  return (
    <footer>
      <div className="container footer-grid">
        <div className="foot-branda">
          <CmsLink
            href="/"
            label={`${site.name} home`}
            tracking={{ buttonName: "Home", buttonId: "footer-logo", buttonLocation: "Footer" }}
          >
            <span className="brand-logo-frame">
              <Image src={logoSrc} alt={logoAlt} fill sizes="245px" className="brand-logo" />
            </span>
          </CmsLink>
          {site.footerMission ? <p>{site.footerMission}</p> : null}
        </div>
        <MenuColumn title="Explore" links={explore} location="Footer explore" idPrefix="footer-explore" />
        <MenuColumn title="Company" links={company} location="Footer company" idPrefix="footer-company" />
        <div>
          <p className="footer-label">Talk to us</p>
          {site.phone ? (
            <a
              href={`tel:${site.phone}`}
              {...trackAttrs({
                event: "phone_click",
                buttonName: "Call us",
                buttonId: "footer-phone",
                buttonLocation: "Footer",
              })}
            >
              {site.phoneDisplay || site.phone}
            </a>
          ) : null}
          {site.email ? (
            <a
              href={`mailto:${site.email}`}
              {...trackAttrs({
                event: "email_click",
                buttonName: "Email us",
                buttonId: "footer-email",
                buttonLocation: "Footer",
              })}
            >
              Email us
            </a>
          ) : null}
          {site.address ? <p>{site.address}</p> : null}
        </div>
      </div>
      <div className="container copyright">
        <span>{site.copyright}</span>
        <div>
          {legal.map((link) => (
            <CmsLink
              key={`${link.label}-${link.href}`}
              href={link.href}
              tracking={{
                buttonName: link.label,
                buttonId: trackIdFromHref("footer-legal", link.href),
                buttonLocation: "Footer legal",
              }}
            >
              {link.label}
            </CmsLink>
          ))}
        </div>
      </div>
    </footer>
  )
}
