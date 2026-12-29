import Link from "next/link"

import { KIT_COMMAND, KIT_PROMPT, SITE_PARTS_LIST } from "@/lib/parts"
import { CopyActions } from "@/components/marketing/copy-actions"
import { Look } from "@/components/marketing/look"
import { PartTile } from "@/components/marketing/part-tile"
import { WallQuiz } from "@/components/marketing/wall-quiz"

const part = (slug: (typeof SITE_PARTS_LIST)[number]["slug"]) =>
  SITE_PARTS_LIST.find((item) => item.slug === slug)!

/** The whole kit as one tile, in the look's own colour. */
function KitTile() {
  return (
    <article className="flex min-h-80 flex-1 flex-col justify-between gap-8 rounded-2xl bg-primary p-6 text-primary-foreground sm:p-8">
      <h3 className="font-display text-5xl leading-none tracking-tight text-balance">
        Or take all six, already working together.
      </h3>
      <div className="flex flex-col items-start gap-4">
        <p className="text-pretty">
          Finish the quiz and the lesson is ticked off. One command gets you the
          whole training site.
        </p>
        {/* The page's own tokens, so the buttons stand out on the colour. */}
        <div className="flex flex-wrap items-center gap-2 text-foreground [--primary-foreground:var(--foreground)] [--primary:var(--background)]">
          <CopyActions
            item="the whole training site"
            command={KIT_COMMAND}
            prompt={KIT_PROMPT}
          />
        </div>
        <Link
          href="/#site"
          className="font-medium underline underline-offset-4"
        >
          Try the whole site
        </Link>
      </div>
    </article>
  )
}

/** The six training-site parts, all live, in one look. */
export function TrainingWall() {
  return (
    <Look className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      <div className="flex min-w-0 flex-col gap-5">
        <PartTile part={part("quiz")}>
          <WallQuiz />
        </PartTile>
        <PartTile part={part("feedback-widget")} className="flex-1" />
      </div>
      <div className="flex min-w-0 flex-col gap-5">
        <PartTile part={part("onboarding-form")} />
        <PartTile part={part("day-agenda")} className="flex-1" />
      </div>
      <div className="flex min-w-0 flex-col gap-5 md:max-lg:col-span-2">
        <PartTile part={part("lesson-sidebar")} />
        <KitTile />
      </div>
      <PartTile
        part={part("site-header")}
        className="md:col-span-2 lg:col-span-3"
      />
    </Look>
  )
}
