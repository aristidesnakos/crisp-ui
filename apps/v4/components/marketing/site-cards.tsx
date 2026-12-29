import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { SITES } from "@/lib/sites"

/** The sites taken apart, each with the pieces to look for. */
export function SiteCards() {
  return (
    <ul className="grid list-none gap-x-8 gap-y-14 p-0 md:grid-cols-2">
      {SITES.map((site) => (
        <li key={site.slug} className="flex flex-col gap-5">
          <div className="overflow-hidden rounded-2xl border">
            <Image
              src={site.image}
              alt={site.alt}
              width={1280}
              height={800}
              sizes="(min-width: 1200px) 560px, (min-width: 768px) 45vw, calc(100vw - 32px)"
              className="h-auto w-full"
            />
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="font-display text-3xl leading-tight">{site.name}</h3>
            <p className="text-pretty text-muted-foreground">{site.lesson}</p>
            <Link
              href={`/sites/${site.slug}`}
              className="inline-flex items-center gap-1.5 self-start font-medium underline underline-offset-4"
            >
              Take {site.name} apart
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </li>
      ))}
    </ul>
  )
}
