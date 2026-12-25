import type { Metadata } from "next"

import GovernmentCommunicationBlog from "@/components/government-communication-blog"
import PageShell from "@/components/page-shell"
import { getBlogPost } from "@/lib/content"
import { detailMetadata } from "@/lib/metadata"

const post = getBlogPost("government-communication-digital-age")

export const metadata: Metadata = detailMetadata({
  title: post.title,
  description: post.excerpt,
  path: post.href as string,
  publishedTime: post.date,
})

export default function GovernmentCommunicationPage() {
  return (
    <PageShell>
      <div className="legacy-page">
        <GovernmentCommunicationBlog />
      </div>
    </PageShell>
  )
}
