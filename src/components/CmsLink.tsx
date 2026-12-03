import Link from "next/link"
import type { ReactNode } from "react"

export function CmsLink({
  href,
  className,
  children,
  onClick,
  current = false,
  label,
}: {
  href: string
  className?: string
  children: ReactNode
  onClick?: () => void
  current?: boolean
  label?: string
}) {
  const external = /^https?:\/\//i.test(href)
  if (external || href.startsWith("#")) {
    return (
      <a
        className={className}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        aria-label={label}
        aria-current={current ? "page" : undefined}
        onClick={onClick}
      >
        {children}
      </a>
    )
  }

  return (
    <Link className={className} href={href} aria-label={label} aria-current={current ? "page" : undefined} onClick={onClick}>
      {children}
    </Link>
  )
}
