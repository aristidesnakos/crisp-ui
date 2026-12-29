import { type Metadata, type ResolvingMetadata } from "next"

import { pageMetadata } from "@/lib/page-metadata"
import { SITES } from "@/lib/sites"
import { SHOWCASE } from "@/lib/tools"
import { DevFeedback } from "@/components/dev/dev-feedback"
import { ShowcaseGrid } from "@/components/marketing/showcase-grid"
import { SiteCards } from "@/components/marketing/site-cards"

export function generateMetadata(
  _props: unknown,
  parent: ResolvingMetadata
): Promise<Metadata> {
  return pageMetadata(
    {
      title: "Real sites, taken apart",
      description:
        "What makes MichiKanji and Setian work, piece by piece, with a version of each piece you can copy.",
      path: "/sites",
    },
    parent
  )
}

export default function SitesPage() {
  const covered = SITES.map((site) => site.name)
  const others = SHOWCASE.filter(
    (item) => item.kind === "built" && !covered.includes(item.name)
  )
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-14 pb-28 md:px-6 md:pt-20">
      <DevFeedback name="Sites.Hero">
        <h1 className="max-w-3xl font-display text-5xl leading-none tracking-tight text-balance md:text-6xl">
          Real sites, taken apart
        </h1>
        <p className="mt-4 mb-14 max-w-2xl text-lg text-pretty text-muted-foreground">
          See which pieces do the work on a live site, why they are there, and
          copy your own version.
        </p>
        <SiteCards />
      </DevFeedback>
      <DevFeedback name="Sites.Others">
        <h2 className="mt-24 mb-8 font-display text-3xl">
          Also built with these parts
        </h2>
        <ShowcaseGrid items={others} />
      </DevFeedback>
    </div>
  )
}
