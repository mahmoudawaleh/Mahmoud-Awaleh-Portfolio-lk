import type { Metadata } from "next"

import BlogPost from "@/components/blog-post"
import PageShell from "@/components/page-shell"
import { getBlogPost } from "@/lib/content"
import { detailMetadata } from "@/lib/metadata"

const post = getBlogPost("gemini-ai-design")

export const metadata: Metadata = detailMetadata({
  title: post.title,
  description: post.excerpt,
  path: post.href as string,
  publishedTime: post.date,
})

export default function GeminiAIDesignPage() {
  return (
    <PageShell>
      <div className="legacy-page">
        <BlogPost />
      </div>
    </PageShell>
  )
}
