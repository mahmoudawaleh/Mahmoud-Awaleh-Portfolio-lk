import { blogPosts, portfolioProjects } from "@/lib/content"
import { identity } from "@/lib/identity"

export const siteConfig = {
  name: identity.organization.name,
  shortName: identity.organization.short_name,
  owner: identity.organization.founder,
  role: identity.organization.founder_title,
  positioning: identity.positioning.line,
  location: identity.organization.location,
  url: identity.links.website,
  description: identity.organization.description,
  contentUpdated: identity.updated,
}

export function absoluteUrl(path: string): string {
  return new URL(path, siteConfig.url).toString()
}

export type HomeSection = {
  id: string
  title: string
  description: string
}

export const homeSections: HomeSection[] = [
  { id: "home", title: "Overview", description: "Positioning, practice areas and current focus." },
  { id: "about", title: "About", description: "Background, practice and working approach." },
  { id: "work", title: "How I work", description: "The research → architecture → build → measure method." },
  {
    id: "portfolio",
    title: "Selected work",
    description: "National identity, security document and editorial design projects.",
  },
  { id: "services", title: "Capabilities", description: "Services across strategy, design, technology and assurance." },
  { id: "blog", title: "Writing", description: "Recent notes on design, AI and government communication." },
  { id: "contact", title: "Contact", description: "Start a conversation about a project or role." },
]

export type ExternalProfile = {
  key: string
  name: string
  href: string
  description: string
}

export const externalProfiles: ExternalProfile[] = [
  {
    key: "github",
    name: `GitHub — ${identity.organization.founder}`,
    href: identity.links.github,
    description: "Repositories, prototypes and engineering work.",
  },
  {
    key: "linkedin",
    name: `LinkedIn — ${identity.organization.founder}`,
    href: identity.links.linkedin,
    description: "Professional profile, experience and correspondence.",
  },
  {
    key: "x",
    name: "X — @mahmoudawaleh",
    href: identity.links.x,
    description: "Short-form commentary on design and public technology.",
  },
  {
    key: "instagram",
    name: "Instagram — @m2awaleh",
    href: identity.links.instagram,
    description: "Selected visual design and identity work.",
  },
  {
    key: "m2-creative-github",
    name: `${identity.organization.name} on GitHub`,
    href: identity.links.github_org,
    description: "Organisation profile for M2 Creative & Consulting.",
  },
  {
    key: "portfolio-2021",
    name: "Design portfolio 2021 on Issuu",
    href: identity.links.portfolio,
    description: "Fifteen years of selected brand and government design work.",
  },
  {
    key: "kaltirsi",
    name: "Kaltirsi / Dabshid",
    href: identity.links.kaltirsi,
    description: "Somali calendar and cultural technology product.",
  },
]

export type SiteEntryKind = "page" | "section" | "article" | "case-study" | "profile" | "registry"

export const siteEntryKindLabels: Record<SiteEntryKind, string> = {
  page: "Page",
  section: "Section",
  article: "Article",
  "case-study": "Case study",
  profile: "Profile",
  registry: "Registry",
}

export type SiteEntry = {
  key: string
  title: string
  description: string
  href: string
  kind: SiteEntryKind
  group: string
  external?: boolean
}

export type SiteGroup = {
  name: string
  count: number
}

export function getSiteEntries(): SiteEntry[] {
  const pages: SiteEntry[] = [
    {
      key: "page-home",
      title: "Home",
      description: "Overview of practice, selected work, capabilities and contact.",
      href: "/",
      kind: "page",
      group: "Pages",
    },
    {
      key: "page-portfolio",
      title: "Portfolio",
      description: "All selected work in a paginated index, with case studies for detailed projects.",
      href: "/portfolio",
      kind: "page",
      group: "Pages",
    },
    {
      key: "page-blog",
      title: "Writing",
      description: "Essays and notes on design, AI tools and government communication.",
      href: "/blog",
      kind: "page",
      group: "Pages",
    },
    {
      key: "page-sitemap",
      title: "Sitemap",
      description: "Every page, section and destination in one paginated index.",
      href: "/sitemap",
      kind: "page",
      group: "Pages",
    },
    {
      key: "registry-identity",
      title: "M2 identity registry",
      description: "Machine-readable name, positioning, principles, links, brand and standards for M2 Creative & Consulting.",
      href: identity.links.identity,
      kind: "registry",
      group: "Machine-readable",
    },
  ]

  const sections: SiteEntry[] = homeSections.map((section) => ({
    key: `section-${section.id}`,
    title: section.title,
    description: section.description,
    href: `/#${section.id}`,
    kind: "section",
    group: "Home sections",
  }))

  const articles: SiteEntry[] = blogPosts
    .filter((post) => post.href || post.externalUrl)
    .map((post) => ({
      key: `article-${post.slug}`,
      title: post.title,
      description: post.excerpt,
      href: post.href ?? post.externalUrl ?? "/blog",
      kind: "article",
      group: "Writing",
      external: !post.href,
    }))

  const caseStudies: SiteEntry[] = portfolioProjects
    .filter((project) => project.caseStudyHref)
    .map((project) => ({
      key: `case-study-${project.slug}`,
      title: project.title,
      description: project.description,
      href: project.caseStudyHref ?? "/portfolio",
      kind: "case-study",
      group: "Case studies",
    }))

  const profiles: SiteEntry[] = externalProfiles.map((profile) => ({
    key: `profile-${profile.key}`,
    title: profile.name,
    description: profile.description,
    href: profile.href,
    kind: "profile",
    group: "Elsewhere",
    external: true,
  }))

  return [...pages, ...sections, ...articles, ...caseStudies, ...profiles]
}

export function getSiteGroups(): SiteGroup[] {
  const counts = new Map<string, number>()
  for (const entry of getSiteEntries()) {
    counts.set(entry.group, (counts.get(entry.group) ?? 0) + 1)
  }
  return [...counts.entries()].map(([name, count]) => ({ name, count }))
}
