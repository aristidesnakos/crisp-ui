import * as React from "react"
import Link from "next/link"
import { cn } from "cn"

import { installCommand, type Part } from "@/lib/parts"
import { getAgentPrompt } from "@/lib/pattern-sections"
import { getRegistryComponent } from "@/lib/registry"
import { source } from "@/lib/source"
import { CopyActions } from "@/components/marketing/copy-actions"

/** The agent prompt from a part's docs page. */
export async function partPrompt(slug: string) {
  const page = source.getPage(["components", slug])
  if (!page) return undefined
  return getAgentPrompt(await page.data.getText("raw")) ?? undefined
}

/** The copy buttons for one part, with its agent prompt from the docs. */
export async function PartActions({
  slug,
  name,
}: {
  slug: string
  name: string
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <CopyActions
        item={name}
        command={installCommand([slug])}
        prompt={await partPrompt(slug)}
      />
      <Link
        href={`/docs/components/${slug}`}
        className="px-1.5 text-sm underline-offset-4 hover:underline"
      >
        Code<span className="sr-only"> and docs for {name}</span>
      </Link>
    </div>
  )
}

/** One part, working, with its name and the ways to take it. */
export function PartTile({
  part,
  className,
  children,
}: {
  part: Part
  className?: string
  /** The live preview. Defaults to the part's docs demo. */
  children?: React.ReactNode
}) {
  const Demo = getRegistryComponent(`${part.slug}-demo`, "radix-nova")
  return (
    <article
      id={part.slug}
      className={cn(
        "flex min-w-0 scroll-mt-24 flex-col overflow-hidden rounded-2xl border bg-background text-foreground",
        className
      )}
    >
      <div className="flex min-w-0 flex-1 items-center justify-center p-5 sm:p-6">
        {children ?? (Demo ? React.createElement(Demo) : null)}
      </div>
      <div className="flex flex-col gap-3 border-t p-5 sm:px-6">
        <div>
          <h3 className="font-semibold">{part.name}</h3>
          <p className="text-sm text-pretty text-muted-foreground">
            {part.pitch}
          </p>
        </div>
        <PartActions slug={part.slug} name={part.name} />
      </div>
    </article>
  )
}
