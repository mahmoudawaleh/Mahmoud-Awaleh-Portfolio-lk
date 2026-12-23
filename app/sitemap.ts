import type { MetadataRoute } from "next"

import { absoluteUrl, siteConfig } from "@/lib/site"
import { blogPosts, portfolioProjects } from "@/lib/content"

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUpdated = new Date(siteConfig.contentUpdated)

  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: siteUpdated, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/portfolio"), lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/blog"), lastModified: siteUpdated, changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/sitemap"), lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.3 },
  ]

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

  return [...pages, ...caseStudies, ...articles]
}
