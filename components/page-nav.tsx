"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"

const links = [
  { name: "Portfolio", href: "/portfolio" },
  { name: "Writing", href: "/blog" },
  { name: "Sitemap", href: "/sitemap" },
]

export default function PageNav() {
  const pathname = usePathname()

  return (
    <nav aria-label="Site sections">
      <ul className="flex items-center gap-1 text-sm">
        {links.map((link) => {
          const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`)

          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-10 items-center rounded-md px-3 transition-colors",
                  isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-primary",
                )}
              >
                {link.name}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
