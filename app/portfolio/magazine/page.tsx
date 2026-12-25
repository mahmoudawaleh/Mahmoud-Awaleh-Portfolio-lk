import type { Metadata } from "next"

import MagazineGallery from "@/components/magazine-gallery"
import PageShell from "@/components/page-shell"
import { getPortfolioProject } from "@/lib/content"
import { detailMetadata } from "@/lib/metadata"

const project = getPortfolioProject("csc-magazine-collection")

export const metadata: Metadata = detailMetadata({
  title: project.title,
  description: project.description,
  path: project.caseStudyHref as string,
  type: "website",
})

export default function MagazinePage() {
  return (
    <PageShell>
      <div className="legacy-page">
        <MagazineGallery />
      </div>
    </PageShell>
  )
}
