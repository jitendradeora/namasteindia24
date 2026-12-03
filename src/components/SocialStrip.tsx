import { SocialIcon } from "@/components/icons"
import type { MenuLink } from "@/lib/wp/content"

const icons = {
  Facebook: "Facebook",
  Instagram: "Instagram",
  Pinterest: "Pinterest",
  YouTube: "YouTube",
} as const

export function SocialStrip({ links }: { links: MenuLink[] }) {
  return (
    <nav className="social-strip" aria-label="Social media">
      <div className="container">
        <p>Follow the journey</p>
        <ul className="social-list">
          {links.map((link) => {
            const name = icons[link.label as keyof typeof icons]
            if (!name) return null
            return (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  <SocialIcon name={name} />
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}
