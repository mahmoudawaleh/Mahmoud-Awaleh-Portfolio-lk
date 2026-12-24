import type { Metadata } from "next"
import Link from "next/link"
import { permanentRedirect } from "next/navigation"
import { ArrowUpRight } from "lucide-react"

import PageIntro from "@/components/page-intro"
import PageShell from "@/components/page-shell"
import Pagination from "@/components/ui/pagination"
import { identity } from "@/lib/identity"
import {
  siteConfig,
  siteEntryKindLabels,
  getSiteEntries,
  getSiteGroups,
  SITEMAP_PER_PAGE,
  type SiteEntry,
} from "@/lib/site"
import { pageHref, resolvePagination } from "@/lib/pagination"

const PER_PAGE_PARAM = "page"

type SitemapPageProps = {
  searchParams: Promise<{ page?: string | string[] }>
}

function displayHref(entry: SiteEntry): string {
  if (!entry.external) return entry.href
  try {
    return new URL(entry.href).hostname.replace(/^www\./, "")
  } catch {
    return entry.href
  }
}

export async function generateMetadata({ searchParams }: SitemapPageProps): Promise<Metadata> {
  const { page: pageParam } = await searchParams
  const { result, canonical } = resolvePagination(getSiteEntries(), pageParam, SITEMAP_PER_PAGE, "/sitemap")
  const title =
    result.page > 1
      ? `Sitemap — Page ${result.page} | ${identity.organization.name}`
      : `Sitemap | ${identity.organization.name}`
  const description = `Every page, section and destination on ${siteConfig.url.replace(/^https?:\/\//, "")}, in one paginated index.`

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  }
}

export default async function SitemapPage({ searchParams }: SitemapPageProps) {
  const { page: pageParam } = await searchParams
  const entries = getSiteEntries()
  const groups = getSiteGroups()
  const { result, canonical, shouldRedirect } = resolvePagination(entries, pageParam, SITEMAP_PER_PAGE, "/sitemap")

  if (shouldRedirect) permanentRedirect(canonical)

  const xmlSitemapHref = "/sitemap.xml"

  return (
    <PageShell>
      <div className="container mx-auto max-w-5xl px-4 py-14 md:py-20">
        <PageIntro
          eyebrow="Sitemap"
          title="Every destination on this site, in one index."
          description="Every page, paginated index page, homepage section, article, case study, profile and machine-readable file — each labelled by type and reachable in one click."
          meta={
            result.totalItems > 0
              ? `${result.startIndex}–${result.endIndex} of ${result.totalItems} destinations · Page ${result.page} of ${result.totalPages}`
              : undefined
          }
        />

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs uppercase tracking-[0.14em] text-muted-foreground">
            {groups.map((group) => (
              <li key={group.name}>
                {group.name} <span className="text-primary">{group.count}</span>
              </li>
            ))}
          </ul>
          <a
            href={xmlSitemapHref}
            className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            XML sitemap
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {result.items.length === 0 ? (
          <p className="mt-12 text-sm text-muted-foreground">This index is empty.</p>
        ) : (
          <ol className="mt-10 border-b border-border">
            {result.items.map((entry) => {
              const isAnchor = Boolean(entry.external || entry.file)
              const anchorProps = entry.external
                ? { href: entry.href, target: "_blank", rel: "noopener noreferrer" }
                : { href: entry.href }

              return (
                <li key={entry.key} className="border-t border-border">
                  {isAnchor ? (
                    <a {...anchorProps} className="group block rounded-sm py-6">
                      <EntryRow entry={entry} />
                    </a>
                  ) : (
                    <Link href={entry.href} className="group block rounded-sm py-6">
                      <EntryRow entry={entry} />
                    </Link>
                  )}
                </li>
              )
            })}
          </ol>
        )}

        <Pagination
          currentPage={result.page}
          totalPages={result.totalPages}
          hrefForPage={(page) => pageHref("/sitemap", page)}
          label="Sitemap pagination"
          className="mt-10"
        />

        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
          Machine-readable index:{" "}
          <a href={xmlSitemapHref} className="text-primary underline-offset-4 hover:underline">
            {siteConfig.url}/sitemap.xml
          </a>{" "}
          and the{" "}
          <a href={identity.links.identity} className="text-primary underline-offset-4 hover:underline">
            identity registry
          </a>{" "}
          — all {result.totalItems} destinations across {result.totalPages} pages, including every paginated index
          page, with {SITEMAP_PER_PAGE} per page via the{" "}
          <span className="font-mono text-foreground">?{PER_PAGE_PARAM}=</span> parameter.
        </p>
      </div>
    </PageShell>
  )
}

function EntryRow({ entry }: { entry: SiteEntry }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6">
      <span className="w-28 shrink-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
        {siteEntryKindLabels[entry.kind]}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-3">
          <span className="text-lg font-medium leading-snug transition-colors group-hover:text-primary">
            {entry.title}
          </span>
          <span aria-hidden="true" className="hidden h-px flex-1 border-b border-dotted border-border sm:block" />
          <span className="hidden shrink-0 font-mono text-xs text-muted-foreground transition-colors group-hover:text-primary sm:inline">
            {displayHref(entry)}
          </span>
        </div>
        <p className="mt-1 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground">
          {entry.description}
        </p>
        <span className="mt-2 inline-block font-mono text-xs text-muted-foreground sm:hidden">
          {displayHref(entry)}
        </span>
      </div>
    </div>
  )
}
