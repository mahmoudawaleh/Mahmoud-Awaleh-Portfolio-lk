import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { permanentRedirect } from "next/navigation"
import { ArrowRight, ArrowUpRight, CalendarDays, Clock } from "lucide-react"

import PageIntro from "@/components/page-intro"
import PageShell from "@/components/page-shell"
import Pagination from "@/components/ui/pagination"
import { blogPosts } from "@/lib/content"
import { identity } from "@/lib/identity"
import { pageHref, resolvePagination } from "@/lib/pagination"
import { BLOG_PER_PAGE } from "@/lib/site"

type BlogIndexProps = {
  searchParams: Promise<{ page?: string | string[] }>
}

export async function generateMetadata({ searchParams }: BlogIndexProps): Promise<Metadata> {
  const { page: pageParam } = await searchParams
  const { result, canonical } = resolvePagination(blogPosts, pageParam, BLOG_PER_PAGE, "/blog")
  const title =
    result.page > 1
      ? `Writing — Page ${result.page} | ${identity.organization.name}`
      : `Writing | ${identity.organization.name}`
  const description = `Essays and field notes on design, AI tools and government communication by ${identity.organization.founder}, founder of ${identity.organization.name}.`

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  }
}

export default async function BlogIndexPage({ searchParams }: BlogIndexProps) {
  const { page: pageParam } = await searchParams
  const { result, canonical, shouldRedirect } = resolvePagination(blogPosts, pageParam, BLOG_PER_PAGE, "/blog")

  if (shouldRedirect) permanentRedirect(canonical)

  return (
    <PageShell>
      <div className="container mx-auto max-w-5xl px-4 py-14 md:py-20">
        <PageIntro
          eyebrow="Writing"
          title="Notes on design, AI and public communication."
          description="Essays and field notes from work at the intersection of visual identity, government communication and emerging tools."
          meta={
            result.totalItems > 0
              ? `${result.startIndex}–${result.endIndex} of ${result.totalItems} entries · Page ${result.page} of ${result.totalPages}`
              : undefined
          }
        />

        {result.items.length === 0 ? (
          <p className="mt-12 text-sm text-muted-foreground">No entries have been published yet.</p>
        ) : (
          <ol className="mt-12 border-b border-border">
            {result.items.map((post, index) => {
              const link = post.href ?? post.externalUrl
              const isExternal = Boolean(post.externalUrl)

              return (
                <li key={post.slug} className="border-t border-border">
                  <article className="group relative grid gap-6 py-8 md:grid-cols-[14rem_1fr] md:gap-10">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-border bg-[#171A1C]">
                      {post.image && !post.image.startsWith("/placeholder") ? (
                        <Image
                          src={post.image}
                          alt=""
                          fill
                          priority={result.page === 1 && index === 0}
                          sizes="(min-width: 768px) 224px, 100vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#171A1C] to-[#0F7C38]">
                          <span className="text-sm font-semibold text-[#F8F3E3]">{post.category}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col justify-center">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
                        <span className="rounded-full border border-primary/40 px-2.5 py-0.5 font-medium text-primary">
                          {post.category}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                          <time dateTime={post.date}>{post.dateLabel}</time>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {post.readTime}
                        </span>
                      </div>

                      <h2 className="mt-3 text-balance text-xl font-semibold leading-snug md:text-2xl">
                        {link ? (
                          isExternal ? (
                            <a
                              href={link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded-sm transition-colors after:absolute after:inset-0 group-hover:text-primary"
                            >
                              {post.title}
                            </a>
                          ) : (
                            <Link
                              href={link}
                              className="rounded-sm transition-colors after:absolute after:inset-0 group-hover:text-primary"
                            >
                              {post.title}
                            </Link>
                          )
                        ) : (
                          post.title
                        )}
                      </h2>

                      <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>

                      {link ? (
                        <span
                          aria-hidden="true"
                          className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary"
                        >
                          {isExternal ? "Read on Issuu" : "Read the essay"}
                          {isExternal ? (
                            <ArrowUpRight className="h-4 w-4" />
                          ) : (
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          )}
                        </span>
                      ) : null}
                    </div>
                  </article>
                </li>
              )
            })}
          </ol>
        )}

        <Pagination
          currentPage={result.page}
          totalPages={result.totalPages}
          hrefForPage={(page) => pageHref("/blog", page)}
          label="Writing pagination"
          className="mt-10"
        />
      </div>
    </PageShell>
  )
}
