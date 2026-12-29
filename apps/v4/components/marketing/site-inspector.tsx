"use client"

import * as React from "react"
import Link from "next/link"
import LearningSiteDemo from "@/examples/radix/learning-site-demo"
import { cn } from "cn"

import { installCommand, SITE_PARTS_LIST } from "@/lib/parts"
import { CopyActions } from "@/components/marketing/copy-actions"
import { Look, LookSwitcher } from "@/components/marketing/look"

type PartKey = (typeof SITE_PARTS_LIST)[number]["key"]
type Box = { top: number; left: number; width: number; height: number }
type Outline = { box: Box; stageWidth: number }

/** Room between a part and its outline. */
const PAD = 8
/** Height of the label, and the least room it needs above a part. */
const TAG = 44
const TOUR_STEP_MS = 1600
/** Below this the label always starts at the left, or it would not fit. */
const NARROW = 640

/**
 * A working training site where every part can be picked up. Pointing at a part
 * (or choosing its name) moves one outline to it, with its name and the ways to
 * copy it. Until someone does, the outline visits each part once.
 */
export function SiteInspector({
  prompts,
}: {
  /** Agent prompts by part slug, read from the docs. */
  prompts: Record<string, string | undefined>
}) {
  const [active, setActive] = React.useState<PartKey>("header")
  const [outline, setOutline] = React.useState<Outline | null>(null)
  const [touring, setTouring] = React.useState(true)
  const stageRef = React.useRef<HTMLDivElement>(null)
  const siteRef = React.useRef<HTMLDivElement>(null)

  const part = SITE_PARTS_LIST.find((item) => item.key === active)!

  const pick = (key: PartKey) => {
    setTouring(false)
    setActive(key)
  }

  // On a phone the parts are stacked, so choosing a name may point off screen.
  const reveal = (key: PartKey) => {
    const target = siteRef.current?.querySelector(`[data-part="${key}"]`)
    if (!target) return
    const { top } = target.getBoundingClientRect()
    if (top > 120 && top < window.innerHeight - 160) return
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollBy({ top: top - 160, behavior: calm ? "auto" : "smooth" })
  }

  // One pass over the parts, then back to the first. Anyone who points, taps or
  // tabs ends it, and it never runs for people who asked for less motion.
  React.useEffect(() => {
    if (!touring) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let step = 0
    const timer = setInterval(() => {
      step += 1
      setActive(SITE_PARTS_LIST[step % SITE_PARTS_LIST.length].key)
      if (step === SITE_PARTS_LIST.length) setTouring(false)
    }, TOUR_STEP_MS)
    return () => clearInterval(timer)
  }, [touring])

  // Follows the active part, also when a quiz answer or a finished form changes
  // its size or pushes it down the page.
  React.useLayoutEffect(() => {
    const stage = stageRef.current
    const site = siteRef.current
    const target = site?.querySelector(`[data-part="${active}"]`)
    if (!stage || !site || !target) return
    const measure = () => {
      const outer = stage.getBoundingClientRect()
      const inner = target.getBoundingClientRect()
      const left = Math.max(inner.left - outer.left - PAD, 0)
      const top = Math.max(inner.top - outer.top - PAD, 0)
      setOutline({
        stageWidth: outer.width,
        box: {
          left,
          top,
          width: Math.min(inner.right - outer.left + PAD, outer.width) - left,
          height: Math.min(inner.bottom - outer.top + PAD, outer.height) - top,
        },
      })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(site)
    observer.observe(target)
    return () => observer.disconnect()
  }, [active])

  const onPoint = (event: React.SyntheticEvent) => {
    const found = (event.target as Element).closest("[data-part]")
    const key = found?.getAttribute("data-part")
    const known = SITE_PARTS_LIST.find((item) => item.key === key)
    if (known && known.key !== active) pick(known.key)
    else if (known && touring) setTouring(false)
  }

  // The label sits on top of the outline, or under it when there is no room. It
  // lines up with the outline's right edge once the part is far enough across.
  let label: React.CSSProperties = {}
  if (outline) {
    const { box, stageWidth } = outline
    const right = box.left + box.width
    label = {
      top: box.top < TAG ? box.top + box.height - 2 : box.top - TAG + 2,
      ...(right > stageWidth / 2 && stageWidth > NARROW
        ? { right: stageWidth - right }
        : { left: box.left }),
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div
        role="group"
        aria-label="Parts of this site"
        className="-mx-4 no-scrollbar flex gap-1.5 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0"
      >
        {SITE_PARTS_LIST.map((item) => (
          <button
            key={item.key}
            type="button"
            aria-pressed={item.key === active}
            onMouseEnter={() => pick(item.key)}
            onFocus={() => pick(item.key)}
            onClick={() => {
              pick(item.key)
              reveal(item.key)
            }}
            className={cn(
              "shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors duration-200",
              item.key === active
                ? "border-foreground bg-foreground text-background"
                : "bg-background"
            )}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div ref={stageRef} className="relative">
        {outline ? (
          <>
            <div
              aria-hidden="true"
              data-slot="part-outline"
              className="pointer-events-none absolute z-20 rounded-xl border-2 border-foreground transition-[top,left,width,height] duration-300 ease-out"
              style={outline.box}
            />
            <div
              data-slot="part-label"
              className="absolute z-30 flex h-11 items-center gap-1 rounded-lg bg-foreground pr-1.5 pl-3 text-background shadow-lg transition-[top] duration-300 ease-out"
              style={label}
            >
              <span className="mr-2 text-sm font-semibold whitespace-nowrap">
                {part.name}
              </span>
              <CopyActions
                key={part.slug}
                item={part.name}
                command={installCommand([part.slug])}
                prompt={prompts[part.slug]}
                inverse
              />
              <Link
                href={`/docs/components/${part.slug}`}
                className="hidden px-2 text-sm underline-offset-4 hover:underline sm:block"
              >
                Code<span className="sr-only"> and docs for {part.name}</span>
              </Link>
            </div>
          </>
        ) : null}
        <Look
          ref={siteRef}
          onPointerMove={onPoint}
          onPointerDown={onPoint}
          onFocus={onPoint}
          className="overflow-hidden rounded-2xl border bg-background shadow-xl shadow-black/5"
        >
          <LearningSiteDemo />
        </Look>
      </div>

      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <p className="text-pretty">
          <span className="font-semibold">{part.name}.</span> {part.job}
        </p>
        <LookSwitcher />
      </div>
    </div>
  )
}
