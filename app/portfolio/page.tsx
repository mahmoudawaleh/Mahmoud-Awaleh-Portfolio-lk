import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { permanentRedirect } from "next/navigation"
import { ArrowRight } from "lucide-react"

import PageIntro from "@/components/page-intro"
import PageShell from "@/components/page-shell"
import Pagination from "@/components/ui/pagination"
import { portfolioProjects } from "@/lib/content"
import { identity } from "@/lib/identity"
import { pageHref, resolvePagination } from "@/lib/pagination"
import { PORTFOLIO_PER_PAGE } from "@/lib/site"
import { cn } from "@/lib/utils"

type PortfolioIndexProps = {
  searchParams: Promise<{ page?: string | string[] }>
}

export async function generateMetadata({ searchParams }: PortfolioIndexProps): Promise<Metadata> {
  const { page: pageParam } = await searchParams
  const { result, canonical } = resolvePagination(
    portfolioProjects,
    pageParam,
    PORTFOLIO_PER_PAGE,
    "/portfolio",
  )
  const title =
    result.page > 1
      ? `Portfolio — Page ${result.page} | ${identity.organization.name}`
      : `Portfolio | ${identity.organization.name}`
  const description =
    "Selected work across government branding, security documents, editorial publishing and sports identity, with case studies for detailed projects."

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  }
}

export default async function PortfolioIndexPage({ searchParams }: PortfolioIndexProps) {
  const { page: pageParam } = await searchParams
  const { result, canonical, shouldRedirect } = resolvePagination(
    portfolioProjects,
    pageParam,
    PORTFOLIO_PER_PAGE,
    "/portfolio",
  )

  if (shouldRedirect) permanentRedirect(canonical)

  return (
    <PageShell>
      <div className="container mx-auto max-w-6xl px-4 py-14 md:py-20">
        <PageIntro
          eyebrow="Portfolio"
          title="Selected work for national institutions and public programmes."
          description="Identity systems, security documents and publications designed for government institutions — with full case studies for detailed projects."
          meta={
            result.totalItems > 0
              ? `${result.startIndex}–${result.endIndex} of ${result.totalItems} projects · Page ${result.page} of ${result.totalPages}`
              : undefined
          }
        />

        {result.items.length === 0 ? (
          <p className="mt-12 text-sm text-muted-foreground">No projects have been published yet.</p>
        ) : (
          <ul className="mt-12 grid gap-6 sm:grid-cols-2">
            {result.items.map((project, index) => {
              const href = project.caseStudyHref

              return (
                <li key={project.slug} className="h-full">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/40 focus-within:border-primary/40">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#171A1C]">
                      {project.image.startsWith("/placeholder") ? (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#171A1C] to-[#0F7C38]">
                          <span className="text-sm font-semibold text-[#F8F3E3]">{project.category}</span>
                        </div>
                      ) : (
                        <Image
                          src={project.image}
                          alt=""
                          fill
                          priority={result.page === 1 && index === 0}
                          sizes="(min-width: 640px) 50vw, 100vw"
                          className={cn(
                            "object-cover transition-transform duration-500",
                            href && "group-hover:scale-[1.03]",
                          )}
                        />
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <span className="text-xs font-medium uppercase tracking-[0.14em] text-primary">
                        {project.category}
                      </span>
                      <h2 className="mt-2 text-balance text-xl font-semibold leading-snug">
                        {href ? (
                          <Link href={href} className="rounded-sm after:absolute after:inset-0 group-hover:text-primary">
                            {project.title}
                          </Link>
                        ) : (
                          project.title
                        )}
                      </h2>
                      <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                        {project.description}
                      </p>

                      <div className="mt-auto flex flex-wrap gap-2 pt-5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {href ? (
                        <span
                          aria-hidden="true"
                          className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary"
                        >
                          View case study
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      ) : null}
                    </div>
                  </article>
                </li>
              )
            })}
          </ul>
        )}

        <Pagination
          currentPage={result.page}
          totalPages={result.totalPages}
          hrefForPage={(page) => pageHref("/portfolio", page)}
          label="Portfolio pagination"
          className="mt-12"
        />
      </div>
    </PageShell>
  )
}
