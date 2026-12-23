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

export function parsePageParam(value: string | string[] | undefined): number {
  const raw = Array.isArray(value) ? value[0] : value
  const parsed = Number.parseInt(raw ?? "", 10)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1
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
