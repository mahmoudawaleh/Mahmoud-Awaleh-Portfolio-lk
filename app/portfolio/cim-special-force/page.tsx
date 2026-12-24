import type { Metadata } from "next"

import CIMShowcase from "@/components/cim-showcase"
import PageShell from "@/components/page-shell"
import { getPortfolioProject } from "@/lib/content"
import { detailMetadata } from "@/lib/metadata"

const project = getPortfolioProject("cim-special-force")

export const metadata: Metadata = detailMetadata({
  title: project.title,
  description: project.description,
  path: project.caseStudyHref as string,
  type: "website",
})

export default function CIMSpecialForcePage() {
  return (
    <PageShell>
      <div className="legacy-page">
        <CIMShowcase />
      </div>
    </PageShell>
  )
}
