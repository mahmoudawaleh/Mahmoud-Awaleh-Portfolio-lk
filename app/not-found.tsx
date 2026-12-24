import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import PageIntro from "@/components/page-intro"
import PageShell from "@/components/page-shell"

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
}

const destinations = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio index" },
  { href: "/blog", label: "Writing" },
  { href: "/sitemap", label: "Sitemap" },
]

export default function NotFound() {
  return (
    <PageShell>
      <div className="container mx-auto max-w-3xl px-4 py-20 md:py-28">
        <PageIntro
          eyebrow="404 — Not found"
          title="That page does not exist."
          description="The address may have changed, or the link may be incomplete. Every destination on this site is listed in the sitemap."
        />

        <nav aria-label="Suggested destinations" className="mt-10">
          <ul className="grid gap-3 sm:grid-cols-2">
            {destinations.map((destination) => (
              <li key={destination.href}>
                <Link
                  href={destination.href}
                  className="group flex min-h-14 items-center justify-between rounded-xl border border-border bg-card px-5 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  {destination.label}
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </PageShell>
  )
}
