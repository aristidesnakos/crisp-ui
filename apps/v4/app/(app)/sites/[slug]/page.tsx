import * as React from "react"
import { type Metadata, type ResolvingMetadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, ArrowUpRight } from "lucide-react"

import { pageMetadata } from "@/lib/page-metadata"
import { SITE_PARTS_LIST } from "@/lib/parts"
import { getRegistryComponent } from "@/lib/registry"
import { getSite, SITES } from "@/lib/sites"
import { DevFeedback } from "@/components/dev/dev-feedback"
import { GoingLive } from "@/components/marketing/going-live"
import { PartActions } from "@/components/marketing/part-tile"
import { WallQuiz } from "@/components/marketing/wall-quiz"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return SITES.map(({ slug }) => ({ slug }))
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const site = getSite((await params).slug)
  if (!site) return {}
  return pageMetadata(
    {
      title: `${site.name}, taken apart`,
      description: `${site.summary} See the pieces that make it work, and copy your own version.`,
      path: `/sites/${site.slug}`,
    },
    parent
  )
}

export default async function SitePage({ params }: Props) {
  const site = getSite((await params).slug)
  if (!site) notFound()
  const other = SITES.find((item) => item.slug !== site.slug)

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-14 pb-28 md:px-6 md:pt-20">
      <DevFeedback name={`Sites.${site.name}.Hero`}>
        <header className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <div className="flex flex-col items-start gap-5">
            <h1 className="font-display text-5xl leading-none tracking-tight text-balance md:text-6xl">
              {site.name}, taken apart
            </h1>
            <p className="text-lg text-pretty">{site.summary}</p>
            <p className="text-pretty text-muted-foreground">{site.lesson}</p>
            <a
              href={site.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium underline underline-offset-4"
            >
              Visit {site.name}
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <div className="overflow-hidden rounded-2xl border">
            <Image
              src={site.image}
              alt={site.alt}
              width={1280}
              height={800}
              priority
              sizes="(min-width: 1024px) 620px, calc(100vw - 32px)"
              className="h-auto w-full"
            />
          </div>
        </header>
      </DevFeedback>

      {site.pieces.map((piece) => {
        const part = SITE_PARTS_LIST.find((item) => item.slug === piece.part)
        // The docs quiz has three questions; beside a capture two are enough.
        const Demo = part
          ? part.slug === "quiz"
            ? WallQuiz
            : getRegistryComponent(`${part.slug}-demo`, "radix-nova")
          : undefined
        return (
          <DevFeedback
            key={piece.title}
            name={`Sites.${site.name}.${piece.title}`}
          >
            <section className="mt-20 border-t pt-10 md:mt-24">
              <h2 className="font-display text-3xl leading-tight text-balance md:text-4xl">
                {piece.title}
              </h2>
              <p className="mt-3 max-w-2xl text-pretty text-muted-foreground">
                {piece.why}
              </p>
              <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
                <figure className="flex min-w-0 flex-col gap-3">
                  <figcaption className="text-sm text-muted-foreground">
                    On {site.name}
                  </figcaption>
                  <div className="flex max-h-[34rem] justify-center overflow-hidden rounded-2xl border bg-paper">
                    <Image
                      {...piece.image}
                      alt={piece.image.alt}
                      sizes="(min-width: 1024px) 560px, calc(100vw - 32px)"
                      className="h-auto w-full object-cover object-top"
                      style={{ maxWidth: Math.min(piece.image.width, 640) }}
                    />
                  </div>
                </figure>
                {part && Demo ? (
                  <div className="flex min-w-0 flex-col gap-3">
                    <p className="text-sm text-muted-foreground">
                      Yours to copy: {part.name}
                    </p>
                    <div
                      data-look={site.look}
                      className="flex min-h-56 items-center justify-center rounded-2xl border bg-background p-5 sm:p-8"
                    >
                      {React.createElement(Demo)}
                    </div>
                    <PartActions slug={part.slug} name={part.name} />
                  </div>
                ) : (
                  <p className="max-w-sm text-pretty text-muted-foreground lg:pt-8">
                    We have not made this one copyable yet.{" "}
                    <a
                      href={`https://github.com/aristidesnakos/crisp-ui/issues/new?title=${encodeURIComponent(`Part request: ${piece.title}`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-foreground underline underline-offset-4"
                    >
                      Ask for it
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>{" "}
                    and it moves up the list.
                  </p>
                )}
              </div>
            </section>
          </DevFeedback>
        )
      })}

      <GoingLive from={site.slug} className="mt-24 border-t pt-16" />

      <nav
        aria-label="More"
        className="mt-24 flex flex-wrap gap-x-8 gap-y-3 border-t pt-8 font-medium"
      >
        {other ? (
          <Link
            href={`/sites/${other.slug}`}
            className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
          >
            Take {other.name} apart
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        ) : null}
        <Link
          href="/#site"
          className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
        >
          Put a whole site together
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </nav>
    </div>
  )
}
