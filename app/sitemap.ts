import type { MetadataRoute } from "next"

import { absoluteUrl, getPaginatedIndexPaths, siteConfig } from "@/lib/site"
import { blogPosts, portfolioProjects } from "@/lib/content"
import { identity } from "@/lib/identity"

const paginatedIndexPriority: Record<string, number> = {
  "/blog": 0.6,
  "/portfolio": 0.7,
  "/sitemap": 0.2,
}

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUpdated = new Date(siteConfig.contentUpdated)

  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: siteUpdated, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/portfolio"), lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/blog"), lastModified: siteUpdated, changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/sitemap"), lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.3 },
  ]

  // Every paginated index page is a canonical, indexable URL, so it belongs in the sitemap too.
  const paginatedIndexes: MetadataRoute.Sitemap = getPaginatedIndexPaths().map((index) => ({
    url: absoluteUrl(index.href),
    lastModified: siteUpdated,
    changeFrequency: index.basePath === "/blog" ? "weekly" : "monthly",
    priority: paginatedIndexPriority[index.basePath] ?? 0.5,
  }))

  const caseStudies: MetadataRoute.Sitemap = portfolioProjects
    .filter((project) => project.caseStudyHref)
    .map((project) => ({
      url: absoluteUrl(project.caseStudyHref as string),
      lastModified: siteUpdated,
      changeFrequency: "monthly",
      priority: 0.8,
    }))

  const articles: MetadataRoute.Sitemap = blogPosts
    .filter((post) => post.href)
    .map((post) => ({
      url: absoluteUrl(post.href as string),
      lastModified: new Date(post.date),
      changeFrequency: "yearly",
      priority: 0.7,
    }))

  const registries: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl(identity.links.identity),
      lastModified: siteUpdated,
      changeFrequency: "monthly",
      priority: 0.2,
    },
  ]

  return [...pages, ...paginatedIndexes, ...caseStudies, ...articles, ...registries]
}
