import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { identity } from "@/lib/identity"

export default function CallToAction() {
  return (
    <section className="border-y border-border py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Start a conversation</p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Do you have a project idea? Let&apos;s discuss it.
          </h2>
          <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Ready to strengthen how your institution communicates, publishes or delivers services? Let&apos;s work
            together on something useful.
          </p>
          <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/#contact">
                Let&apos;s work together
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={identity.links.portfolio} target="_blank" rel="noopener noreferrer">
                View complete portfolio
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
