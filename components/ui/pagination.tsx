import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"

type PaginationProps = {
  currentPage: number
  totalPages: number
  hrefForPage: (page: number) => string
  label?: string
  className?: string
}

type PageItem = number | "ellipsis"

function getPageItems(currentPage: number, totalPages: number): PageItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  const pageSet = new Set<number>([1, totalPages, currentPage - 1, currentPage, currentPage + 1])

  if (currentPage <= 4) {
    for (let page = 2; page <= 5; page += 1) pageSet.add(page)
  }

  if (currentPage >= totalPages - 3) {
    for (let page = totalPages - 4; page <= totalPages - 1; page += 1) pageSet.add(page)
  }

  const sorted = [...pageSet].filter((page) => page >= 1 && page <= totalPages).sort((a, b) => a - b)
  const items: PageItem[] = []

  sorted.forEach((page, index) => {
    const previous = sorted[index - 1]
    if (previous !== undefined && page - previous > 1) items.push("ellipsis")
    items.push(page)
  })

  return items
}

const baseItemClass =
  "inline-flex h-10 min-w-10 items-center justify-center rounded-md border px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"

const interactiveItemClass = cn(baseItemClass, "border-border text-foreground hover:border-primary hover:text-primary")

export default function Pagination({
  currentPage,
  totalPages,
  hrefForPage,
  label = "Pagination",
  className,
}: PaginationProps) {
  if (totalPages <= 1) return null

  const pageItems = getPageItems(currentPage, totalPages)

  return (
    <nav
      aria-label={label}
      className={cn("flex flex-col items-center gap-4 border-t border-border pt-6 sm:flex-row sm:justify-between", className)}
    >
      <p aria-live="polite" aria-atomic="true" className="text-sm text-muted-foreground">
        Page <span className="font-medium text-foreground">{currentPage}</span> of{" "}
        <span className="font-medium text-foreground">{totalPages}</span>
      </p>

      <ul className="flex flex-wrap items-center justify-center gap-1.5">
        <li>
          {currentPage > 1 ? (
            <Link
              href={hrefForPage(currentPage - 1)}
              rel="prev"
              aria-label={`Previous page, page ${currentPage - 1} of ${totalPages}`}
              className={interactiveItemClass}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span className="ml-1 hidden sm:inline">Previous</span>
            </Link>
          ) : (
            <span
              aria-disabled="true"
              aria-label="Previous page, unavailable"
              className={cn(baseItemClass, "cursor-not-allowed border-border/50 text-muted-foreground/50")}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span className="ml-1 hidden sm:inline">Previous</span>
            </span>
          )}
        </li>

        {pageItems.map((item, index) =>
          item === "ellipsis" ? (
            <li key={`ellipsis-${index}`} aria-hidden="true" className="px-1 text-sm text-muted-foreground">
              …
            </li>
          ) : (
            <li key={item}>
              {item === currentPage ? (
                <span
                  aria-current="page"
                  className={cn(baseItemClass, "border-primary bg-primary text-primary-foreground")}
                >
                  {item}
                </span>
              ) : (
                <Link href={hrefForPage(item)} aria-label={`Page ${item}`} className={interactiveItemClass}>
                  {item}
                </Link>
              )}
            </li>
          ),
        )}

        <li>
          {currentPage < totalPages ? (
            <Link
              href={hrefForPage(currentPage + 1)}
              rel="next"
              aria-label={`Next page, page ${currentPage + 1} of ${totalPages}`}
              className={interactiveItemClass}
            >
              <span className="mr-1 hidden sm:inline">Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : (
            <span
              aria-disabled="true"
              aria-label="Next page, unavailable"
              className={cn(baseItemClass, "cursor-not-allowed border-border/50 text-muted-foreground/50")}
            >
              <span className="mr-1 hidden sm:inline">Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </span>
          )}
        </li>
      </ul>
    </nav>
  )
}
