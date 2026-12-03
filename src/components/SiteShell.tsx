import type { ReactNode } from "react"
import { getShell } from "@/lib/wp/content"
import { BackToTop } from "./BackToTop"
import { SiteFooter } from "./SiteFooter"
import { SiteHeader } from "./SiteHeader"
import { SocialStrip } from "./SocialStrip"

export async function SiteShell({
  variant = "inner",
  children,
}: {
  variant?: "home" | "inner"
  children: ReactNode
}) {
  const shell = await getShell()
  const links = variant === "home" ? shell.homeMenu : shell.innerMenu

  return (
    <div className="site-shell">
      <SiteHeader variant={variant} links={links} site={shell.site} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <SocialStrip links={shell.site.socials} />
      <SiteFooter
        explore={shell.explore}
        company={shell.company}
        legal={shell.legal}
        site={shell.site}
      />
      <BackToTop />
    </div>
  )
}
