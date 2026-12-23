import Link from "next/link"

import Footer from "@/components/footer"
import PageNav from "@/components/page-nav"
import { identity } from "@/lib/identity"

const { organization } = identity

export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
        <div className="container mx-auto flex items-center justify-between gap-4 px-4 py-3">
          <Link
            href="/"
            aria-label={`${organization.founder}, back to homepage`}
            className="flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 text-xs font-bold text-primary"
            >
              {organization.short_name}
            </span>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="text-sm font-semibold">{organization.name}</span>
              <span className="text-xs text-muted-foreground">{organization.founder}</span>
            </span>
          </Link>

          <PageNav />
        </div>
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer />
    </div>
  )
}
