import type { Metadata } from "next"

import { identity } from "@/lib/identity"

type DetailMetadataInput = {
  title: string
  description: string
  path: string
  publishedTime?: string
  type?: "article" | "website"
}

export function detailMetadata({
  title,
  description,
  path,
  publishedTime,
  type = "article",
}: DetailMetadataInput): Metadata {
  const fullTitle = `${title} | ${identity.organization.name}`

  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      type,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  }
}
