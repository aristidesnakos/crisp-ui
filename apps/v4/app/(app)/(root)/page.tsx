import { type Metadata, type ResolvingMetadata } from "next"
import Link from "next/link"

import { heroCopy, siteConfig } from "@/lib/config"
import {
  AGENT_LINE,
  KIT_COMMAND,
  KIT_PROMPT,
  SITE_PARTS_LIST,
} from "@/lib/parts"
import { PRO_PRICE } from "@/lib/plans"
import { DevFeedback } from "@/components/dev/dev-feedback"
import { CopyActions, CopyLine } from "@/components/marketing/copy-actions"
import { LookProvider } from "@/components/marketing/look"
import { partPrompt } from "@/components/marketing/part-tile"
import { Section } from "@/components/marketing/section"
import { SiteCards } from "@/components/marketing/site-cards"
import { SiteInspector } from "@/components/marketing/site-inspector"
import { Button } from "@/registry/new-york-v4/ui/button"

const title = `${heroCopy.lead} ${heroCopy.emphasis}`
const metadataTitle = `${siteConfig.name} - ${title}`
const description = siteConfig.description

export const dynamic = "force-static"
export const revalidate = false

export async function generateMetadata(
  _props: unknown,
  parent: ResolvingMetadata
): Promise<Metadata> {
  // This openGraph replaces the layout's whole object, so carry over the card
  // app/opengraph-image.tsx put there. Twitter falls back to it.
  const { openGraph } = await parent

  return {
    title: { absolute: metadataTitle },
    description,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      url: "/",
      title: metadataTitle,
      description,
      siteName: siteConfig.name,
      images: openGraph?.images,
    },
    twitter: {
      card: "summary_large_image",
      title: metadataTitle,
      description,
    },
  }
}

async function LandingSite() {
  const prompts = Object.fromEntries(
    await Promise.all(
      SITE_PARTS_LIST.map(
        async ({ slug }) => [slug, await partPrompt(slug)] as const
      )
    )
  )
  return (
    <DevFeedback name="Landing.Site">
      <section
        id="site"
        className="scroll-mt-16 bg-paper px-4 pt-12 pb-24 md:px-6 md:pt-16"
      >
        <div className="mx-auto w-full max-w-7xl">
          <h1 className="max-w-4xl font-display text-5xl leading-[0.95] tracking-tight text-balance sm:text-6xl md:text-7xl">
            {heroCopy.lead} {heroCopy.emphasis}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-pretty text-muted-foreground">
            This is a working training site. Point at any part to see what it is
            and copy it, or hand the whole site to your AI agent.
          </p>
          <div className="mt-6 mb-10 flex flex-wrap gap-2">
            <CopyActions
              size="lg"
              item="the whole site"
              promptLabel="Copy the whole site for AI"
              prompt={KIT_PROMPT}
              command={KIT_COMMAND}
            />
          </div>
          <SiteInspector prompts={prompts} />
        </div>
      </section>
    </DevFeedback>
  )
}

const AGENT_FACTS = [
  [
    "A prompt with every part",
    "“Copy for AI” gives your agent the install command, the exact props, the rules and the checks to run before it says it is done.",
  ],
  [
    "Pages your agent can read",
    "Add .md to any docs page for plain Markdown. Each part also has a JSON file with its full source.",
  ],
  [
    "Code you own",
    "The files land in your project, so your agent can read and change them. There is no package to work around.",
  ],
] as const

function LandingAgents() {
  return (
    <DevFeedback name="Landing.Agents">
      <Section
        id="agents"
        wide
        title="Made to hand to an agent"
        lede="Claude Code, Cursor, Lovable or whichever you use. Paste one line and it can find everything here by itself."
      >
        <div className="flex flex-col gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <code className="font-mono text-sm leading-relaxed break-words">
            {AGENT_LINE}
          </code>
          <div className="shrink-0">
            <CopyLine value={AGENT_LINE} />
          </div>
        </div>
        <dl className="mt-12 grid gap-10 md:grid-cols-3">
          {AGENT_FACTS.map(([term, detail]) => (
            <div key={term} className="flex flex-col gap-1.5">
              <dt className="font-semibold">{term}</dt>
              <dd className="text-pretty text-muted-foreground">{detail}</dd>
            </div>
          ))}
        </dl>
        <Link
          href="/docs/ai"
          className="mt-10 inline-block font-medium underline underline-offset-4"
        >
          Set up your agent
        </Link>
      </Section>
    </DevFeedback>
  )
}

function LandingSites() {
  return (
    <DevFeedback name="Landing.Sites">
      <Section
        id="sites"
        wide
        tone="paper"
        title="Seen on real sites"
        lede="Two live sites, piece by piece: what each piece is for, and your own version to copy."
      >
        <SiteCards />
      </Section>
    </DevFeedback>
  )
}

function LandingFree() {
  return (
    <DevFeedback name="Landing.Free">
      <section className="py-20 md:py-28">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 md:grid-cols-2 md:gap-16 md:px-6">
          <div className="flex flex-col items-start gap-4">
            <h2 className="font-display text-4xl leading-tight text-balance">
              Every part is free
            </h2>
            <p className="text-pretty text-muted-foreground">
              Open source under the MIT licence. The code goes into your project
              and it is yours: change it, ship it, use it for clients.
            </p>
            <Button size="lg" asChild>
              <Link href="/components">See all components</Link>
            </Button>
          </div>
          <div className="flex flex-col items-start gap-4">
            <h2 className="font-display text-4xl leading-tight text-balance">
              Going live is what we charge for
            </h2>
            <p className="text-pretty text-muted-foreground">
              Parts are screens. Sign-in, a database and saved progress come
              next. Pro will set those up in accounts you own, for {PRO_PRICE}{" "}
              once per tool. It is coming soon; if you need it now, we can do it
              for you.
            </p>
            <Button size="lg" variant="outline" asChild>
              <Link href="/pricing">See pricing</Link>
            </Button>
          </div>
        </div>
      </section>
    </DevFeedback>
  )
}

export default function IndexPage() {
  return (
    <LookProvider>
      <div className="flex flex-1 flex-col">
        <LandingSite />
        <LandingAgents />
        <LandingSites />
        <LandingFree />
      </div>
    </LookProvider>
  )
}
