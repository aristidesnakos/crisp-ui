import { type Metadata, type ResolvingMetadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { siteConfig } from "@/lib/config"
import { TOOLS } from "@/lib/tools"
import { DevFeedback } from "@/components/dev/dev-feedback"
import { ToolCard } from "@/components/marketing/moments"
import { Eyebrow, Section } from "@/components/marketing/section"

const title = "Tools"
const description =
  "Finished tools for jobs that need a paper trail. The training tracker is ready; sign-offs, approvals, inspections and incidents are coming next."

export async function generateMetadata(
  _props: unknown,
  parent: ResolvingMetadata
): Promise<Metadata> {
  // This openGraph replaces the layout's whole object, so carry over the
  // layout's card. Twitter falls back to it.
  const { openGraph } = await parent
  const socialTitle = `${title} - ${siteConfig.name}`

  return {
    title,
    description,
    alternates: { canonical: "/tools" },
    openGraph: {
      type: "website",
      url: "/tools",
      title: socialTitle,
      description,
      siteName: siteConfig.name,
      images: openGraph?.images,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
    },
  }
}

const STEPS = [
  {
    title: "Try it with sample data",
    text: "Click through the tracker with sample data. Type what you track and watch it change to match. Nothing is sent or saved.",
  },
  {
    title: "Describe your team",
    text: "Answer four questions: who you track, what they must complete, who signs off and who else hears. We turn your answers into instructions your AI assistant follows.",
  },
  {
    title: "Connect it to your own accounts",
    text: "Your assistant swaps the demo server for your own sign-in and database, then runs the checks and shows you the results. The accounts are yours, and your people's records never pass through us.",
  },
]

const BUILT_IN = [
  [
    "The count before every send",
    "Nobody emails the whole company by accident.",
  ],
  [
    "A reason on every sign-off",
    "Decisions still explain themselves months later.",
  ],
  [
    "A record your server writes",
    "Every send, sign-off and failure is one entry, written by your server rather than the browser. The screen only displays it.",
  ],
  [
    "No personal details in emails",
    "First name and training name. Nothing else.",
  ],
  [
    "Made for keyboards",
    "Real buttons, labelled fields and proper tables. We have not yet tested with a screen reader, and contrast follows your theme, so check both before you rely on it.",
  ],
] as const

function ToolsHowItWorks() {
  return (
    <DevFeedback name="Tools.HowItWorks">
      <Section
        id="how-it-works"
        space="roomy"
        tone="paper"
        eyebrow="How it works"
        title="From sample to yours in three steps"
        lede="Off-the-shelf software fits someone else's process, and a developer takes months. Now you start from a finished tool and shape it in plain words."
      >
        <ol className="grid list-none gap-12 p-0 md:grid-cols-3 md:gap-14">
          {STEPS.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-3">
              <span className="font-display text-6xl leading-none text-brand">
                {i + 1}
              </span>
              <h3 className="text-xl font-medium">{step.title}</h3>
              <p className="text-pretty text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
        <Link
          href="/tools/training-tracker#make-it-yours"
          className="mt-14 inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline"
        >
          Answer the four questions now
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </Section>
    </DevFeedback>
  )
}

function ToolsAudit() {
  return (
    <DevFeedback name="Tools.Audit">
      <Section
        id="built-for-the-audit"
        space="roomy"
        eyebrow="Built for the day someone asks"
        title="A record you can show when someone asks"
        lede="Your people's records live in accounts you own. We never store them."
      >
        <dl className="grid max-w-4xl gap-x-16 gap-y-10 sm:grid-cols-2">
          {BUILT_IN.map(([name, text]) => (
            <div key={name} className="flex flex-col gap-1.5">
              <dt className="font-display text-2xl leading-tight">{name}</dt>
              <dd className="text-pretty text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-14 max-w-2xl text-sm text-pretty text-muted-foreground">
          Who gets access, how long you keep records and what your policies
          require stay yours to decide. Real Good Site makes your rules easy to
          follow. It does not make you compliant on its own, and we will never
          claim it does. The screens are ours; the server side is built in your
          own accounts, so read what your assistant built before you invite your
          team.
        </p>
      </Section>
    </DevFeedback>
  )
}

export default function ToolsPage() {
  const [featured, ...rest] = TOOLS
  return (
    <div className="flex flex-1 flex-col pb-24">
      <DevFeedback name="Tools.Hero">
        <header className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 pt-20 pb-12 md:px-6 md:pt-24">
          <Eyebrow>Tools</Eyebrow>
          <h1 className="max-w-3xl font-display text-5xl leading-[0.98] tracking-tight text-balance md:text-6xl">
            Finished tools for jobs that need a paper trail
          </h1>
          <p className="max-w-2xl text-lg text-pretty text-muted-foreground">
            The training tracker works the moment you open it, with sample data.
            Make it yours in plain words, then have your AI assistant connect it
            to your own accounts. The other tools are on the way.
          </p>
        </header>
      </DevFeedback>
      <DevFeedback name="Tools.Grid">
        <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 md:grid-cols-2 md:px-6 lg:grid-cols-3">
          <div className="md:col-span-2 lg:col-span-2 lg:row-span-2 [&>article]:h-full">
            <ToolCard tool={featured} featured />
          </div>
          {rest.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </DevFeedback>
      <div className="mt-24">
        <ToolsHowItWorks />
        <ToolsAudit />
      </div>
      <DevFeedback name="Tools.Request">
        <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
          <div className="flex flex-col gap-2 rounded-2xl border border-dashed p-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-display text-2xl">Need a different tool?</h2>
              <p className="text-sm text-muted-foreground">
                Tell us the job. The most requested tool gets built next.
              </p>
            </div>
            <a
              href="https://github.com/aristidesnakos/crisp-ui/issues/new?title=Tool%20request%3A%20"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-brand underline-offset-4 hover:underline"
            >
              Request a tool
            </a>
          </div>
        </div>
      </DevFeedback>
    </div>
  )
}
