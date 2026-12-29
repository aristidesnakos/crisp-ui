import type { Metadata, ResolvingMetadata } from "next"

import { siteConfig } from "@/lib/config"

/**
 * Metadata for a marketing page. A page's openGraph replaces the layout's whole
 * object, so the card from app/opengraph-image.tsx is carried over; Twitter
 * falls back to it.
 */
export async function pageMetadata(
  page: { title: string; description: string; path: string },
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { openGraph } = await parent
  const title = `${page.title} - ${siteConfig.name}`
  const { description, path } = page
  return {
    title: page.title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      title,
      description,
      siteName: siteConfig.name,
      images: openGraph?.images,
    },
    twitter: { card: "summary_large_image", title, description },
  }
}
