import type { Metadata } from "next"

import PageShell from "@/components/page-shell"
import SportsLogosGallery from "@/components/sports-logos-gallery"
import { getPortfolioProject } from "@/lib/content"
import { detailMetadata } from "@/lib/metadata"

const project = getPortfolioProject("regional-sports-logos")

export const metadata: Metadata = detailMetadata({
  title: project.title,
  description: project.description,
  path: project.caseStudyHref as string,
  type: "website",
})

export default function SportsLogosPage() {
  return (
    <PageShell>
      <div className="legacy-page">
        <SportsLogosGallery />
      </div>
    </PageShell>
  )
}
