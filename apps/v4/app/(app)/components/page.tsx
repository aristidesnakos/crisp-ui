import { type Metadata, type ResolvingMetadata } from "next"
import Link from "next/link"

import { pageMetadata } from "@/lib/page-metadata"
import { WORKFLOW_PARTS } from "@/lib/parts"
import { DevFeedback } from "@/components/dev/dev-feedback"
import { GoingLive } from "@/components/marketing/going-live"
import { Look, LookProvider, LookSwitcher } from "@/components/marketing/look"
import { PartTile } from "@/components/marketing/part-tile"
import { TrainingWall } from "@/components/marketing/training-wall"

export function generateMetadata(
  _props: unknown,
  parent: ResolvingMetadata
): Promise<Metadata> {
  return pageMetadata(
    {
      title: "Components",
      description:
        "Every part, live. Onboarding forms, quizzes, lesson sidebars, feedback, sign-offs and more. Copy the command or a prompt for your AI assistant.",
      path: "/components",
    },
    parent
  )
}

export default function ComponentsPage() {
  return (
    <LookProvider>
      <DevFeedback name="Components.Training">
        <section className="mx-auto w-full max-w-7xl px-4 pt-14 pb-20 md:px-6 md:pt-20">
          <h1 className="font-display text-5xl leading-none tracking-tight md:text-6xl">
            Components
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-pretty text-muted-foreground">
            All of them work right here. Try one, then copy its command, or a
            prompt that tells your AI assistant how to use it.
          </p>
          <LookSwitcher className="mt-6 mb-12" />
          <h2 className="mb-5 text-xl font-semibold">For a training site</h2>
          <TrainingWall />
        </section>
      </DevFeedback>
      <DevFeedback name="Components.Workflow">
        <section className="mx-auto w-full max-w-7xl px-4 pb-24 md:px-6">
          <h2 className="mb-1 text-xl font-semibold">
            For tracking who has done it
          </h2>
          <p className="mb-5 text-muted-foreground">
            For screens like the{" "}
            <Link
              href="/tools/training-tracker"
              className="text-foreground underline underline-offset-4"
            >
              training tracker
            </Link>
            .
          </p>
          <Look className="grid gap-5 lg:grid-cols-2">
            {WORKFLOW_PARTS.map((part) => (
              <PartTile key={part.slug} part={part} />
            ))}
          </Look>
        </section>
      </DevFeedback>
      <div className="border-t">
        <div className="mx-auto w-full max-w-7xl px-4 py-20 md:px-6">
          <GoingLive from="components" />
        </div>
      </div>
    </LookProvider>
  )
}
