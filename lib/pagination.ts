export type PaginatedResult<T> = {
  items: T[]
  page: number
  perPage: number
  totalItems: number
  totalPages: number
  startIndex: number
  endIndex: number
  hasPrevious: boolean
  hasNext: boolean
}

export type ResolvedPagination<T> = {
  result: PaginatedResult<T>
  canonical: string
  shouldRedirect: boolean
}

const POSITIVE_INTEGER = /^[1-9]\d*$/

export function parsePageParam(value: string | string[] | undefined): number {
  const raw = Array.isArray(value) ? value[0] : value
  if (!raw || !POSITIVE_INTEGER.test(raw)) return 1
  const parsed = Number.parseInt(raw, 10)
  return Number.isSafeInteger(parsed) ? parsed : 1
}

export function paginate<T>(items: T[], requestedPage: number, perPage: number): PaginatedResult<T> {
  const safePerPage = Math.max(1, Math.trunc(perPage))
  const totalItems = items.length
  const totalPages = Math.max(1, Math.ceil(totalItems / safePerPage))
  const page = Math.min(Math.max(1, Math.trunc(requestedPage) || 1), totalPages)
  const start = (page - 1) * safePerPage
  const pageItems = items.slice(start, start + safePerPage)

  return {
    items: pageItems,
    page,
    perPage: safePerPage,
    totalItems,
    totalPages,
    startIndex: totalItems === 0 ? 0 : start + 1,
    endIndex: start + pageItems.length,
    hasPrevious: page > 1,
    hasNext: page < totalPages,
  }
}

export function pageHref(basePath: string, page: number): string {
  return page <= 1 ? basePath : `${basePath}?page=${page}`
}

/**
 * Resolves a requested page against the collection and reports whether the request URL is
 * already the canonical one. Malformed, out-of-range and `?page=1` requests redirect to the
 * canonical href so every collection has exactly one URL per page.
 */
export function resolvePagination<T>(
  items: T[],
  pageParam: string | string[] | undefined,
  perPage: number,
  basePath: string,
): ResolvedPagination<T> {
  const raw = Array.isArray(pageParam) ? pageParam[0] : pageParam
  const requestedPage = parsePageParam(raw)
  const result = paginate(items, requestedPage, perPage)
  const canonical = pageHref(basePath, result.page)

  const isCanonical =
    raw === undefined ? result.page === 1 : raw === String(result.page) && result.page > 1

  return { result, canonical, shouldRedirect: !isCanonical }
}
