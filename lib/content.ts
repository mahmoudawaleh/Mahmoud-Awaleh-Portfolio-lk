export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  dateLabel: string
  readTime: string
  image?: string
  href?: string
  externalUrl?: string
  featured?: boolean
}

export type PortfolioProject = {
  slug: string
  title: string
  category: string
  description: string
  image: string
  tags: string[]
  caseStudyHref?: string
}

export function getBlogPost(slug: string): BlogPost {
  const post = blogPosts.find((entry) => entry.slug === slug)
  if (!post) throw new Error(`Unknown blog post: ${slug}`)
  return post
}

export function getPortfolioProject(slug: string): PortfolioProject {
  const project = portfolioProjects.find((entry) => entry.slug === slug)
  if (!project) throw new Error(`Unknown portfolio project: ${slug}`)
  return project
}

export const blogPosts: BlogPost[] = [
  {
    slug: "gemini-creative-exploration",
    title: "Exploring Creative Possibilities with Google Gemini",
    excerpt:
      "Discover how I'm using Google Gemini to enhance creative workflows and explore new design possibilities in my professional projects.",
    category: "AI Tools",
    date: "2024-06-15",
    dateLabel: "June 15, 2024",
    readTime: "4 min read",
    image: "/images/blog/gemini-share-screenshot.jpeg",
    href: "/blog/gemini-creative-exploration",
    featured: true,
  },
  {
    slug: "gemini-ai-design",
    title: "Exploring AI-Powered Design: My Experience with Google Gemini",
    excerpt:
      "In this post, I share my insights on using Google Gemini for creative design work and how AI tools are transforming the design landscape in government communications.",
    category: "Technology",
    date: "2024-06-10",
    dateLabel: "June 10, 2024",
    readTime: "5 min read",
    image: "/images/blog/ai-gemini-cover.jpeg",
    href: "/blog/gemini-ai-design",
    featured: true,
  },
  {
    slug: "government-communication-digital-age",
    title: "The Future of Government Communication in the Digital Age",
    excerpt:
      "Exploring how modern communication strategies can bridge the gap between government institutions and citizens through digital innovation and strategic engagement.",
    category: "Communication",
    date: "2023-12-15",
    dateLabel: "Dec 15, 2023",
    readTime: "5 min read",
    href: "/blog/government-communication-digital-age",
    featured: true,
  },
  {
    slug: "design-portfolio-2021",
    title: "My Complete Design Portfolio 2021 - A Journey Through 15 Years",
    excerpt:
      "Take a comprehensive look at my design evolution, featuring major projects, brand identities, and creative solutions developed over 15 years of professional experience.",
    category: "Portfolio",
    date: "2023-12-20",
    dateLabel: "Dec 20, 2023",
    readTime: "10 min read",
    image: "/images/mahmoud-formal.jpg",
    externalUrl: "https://issuu.com/mahmoudawaleh/docs/m2_portfolio_2021",
    featured: false,
  },
  {
    slug: "building-trust-visual-identity",
    title: "Building Trust Through Visual Identity Design",
    excerpt:
      "How strategic design choices can enhance public trust and improve institutional credibility.",
    category: "Design",
    date: "2023-12-10",
    dateLabel: "Dec 10, 2023",
    readTime: "7 min read",
    featured: false,
  },
  {
    slug: "private-sector-to-public-service",
    title: "From Private Sector to Public Service: A Journey",
    excerpt:
      "Lessons learned from transitioning from high-paying private sector roles to meaningful public service.",
    category: "Career",
    date: "2023-12-05",
    dateLabel: "Dec 5, 2023",
    readTime: "6 min read",
    featured: false,
  },
]

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "national-id-card",
    title: "Somaliland National ID Card Design",
    category: "Government Branding",
    description: "Complete design and branding for Somaliland's national identification system.",
    image: "/images/mahmoud-office.jpg",
    tags: ["Branding", "Government", "Identity Design"],
  },
  {
    slug: "visa-sticker",
    title: "Somaliland Visa Sticker Design",
    category: "Government Security",
    description:
      "Comprehensive visa sticker design system featuring multiple visa types with advanced security features and professional government branding.",
    image: "/images/visa-design.jpeg",
    tags: ["Security Design", "Government", "Document Design"],
  },
  {
    slug: "cim-special-force",
    title: "Somaliland Presidential Special Force (CIM) Logo",
    category: "Government Security",
    description:
      "Professional logo design for Ciidanka Ilaalada Madaxtooyada JSL (CIM) - the Presidential Special Force, featuring military symbolism and national identity elements.",
    image: "/images/cim/cim-logo-main.png",
    tags: ["Security Design", "Government", "Military Branding"],
    caseStudyHref: "/portfolio/cim-special-force",
  },
  {
    slug: "voter-id-design",
    title: "Somaliland Voter ID Design",
    category: "Electoral Design",
    description: "Comprehensive voter identification card design for democratic processes.",
    image: "/images/mahmoud-formal.jpg",
    tags: ["Electoral", "Design", "Democracy"],
  },
  {
    slug: "vehicle-tax-sticker",
    title: "Vehicle Tax Sticker Design",
    category: "Public Service",
    description: "First-ever vehicle tax sticker design for Somaliland transportation system.",
    image: "/images/mahmoud-working.jpg",
    tags: ["Transportation", "Tax", "Public Service"],
  },
  {
    slug: "csc-magazine-collection",
    title: "CSC Somaliland Magazine Collection",
    category: "Editorial & Publishing",
    description:
      "Quarterly magazine publication showcasing civil service reforms, achievements, and institutional developments throughout 2023.",
    image: "/images/magazines/csc-q1-2023.png",
    tags: ["Publishing", "Editorial", "Communications"],
    caseStudyHref: "/portfolio/magazine",
  },
  {
    slug: "regional-sports-logos",
    title: "Somaliland Regional Sports Logos Redesign",
    category: "Sports Branding",
    description:
      "Complete redesign of Somaliland regional sports logos and branding, creating professional identities for football clubs across the country.",
    image: "/images/sports-logos/all-logos.webp",
    tags: ["Sports", "Regional", "Logo Design"],
    caseStudyHref: "/portfolio/sports-logos",
  },
  {
    slug: "civil-service-branding",
    title: "Civil Service Commission Branding",
    category: "Corporate Identity",
    description: "Comprehensive branding and communication strategy for the Civil Service Commission.",
    image: "/placeholder.svg?height=300&width=400",
    tags: ["Corporate", "Government", "Strategy"],
  },
]
