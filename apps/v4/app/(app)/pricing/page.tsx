import { type Metadata, type ResolvingMetadata } from "next"
import Link from "next/link"
import { cn } from "cn"
import { Check } from "lucide-react"

import { pageMetadata } from "@/lib/page-metadata"
import { LAUNCH, REVIEW, type Offer } from "@/lib/plans"
import { DevFeedback } from "@/components/dev/dev-feedback"
import { BookButton } from "@/components/marketing/book-button"
import { Section } from "@/components/marketing/section"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/new-york-v4/ui/accordion"
import { Button } from "@/registry/new-york-v4/ui/button"

export function generateMetadata(
  _props: unknown,
  parent: ResolvingMetadata
): Promise<Metadata> {
  return pageMetadata(
    {
      title: "Pricing",
      description: `Every part is free. When real people will use your site, we check it for ${REVIEW.price} or launch it for you for ${LAUNCH.price}.`,
      path: "/pricing",
    },
    parent
  )
}

const FREE = {
  name: "Do it yourself",
  price: "$0",
  note: "forever",
  blurb: "Copy any part, or the whole training site, and build with it.",
  features: [
    "Every component, open source (MIT)",
    "The six-part training site, wired together",
    "A prompt for your AI assistant with every part",
    "The training tracker with sample data",
  ],
}

const PLANS = [FREE, REVIEW, LAUNCH]

const STEPS = [
  [
    "Book a call",
    "Free, and you don't need to prepare. Tell us who the site is for and what you have so far. If you don't need us, we'll say so.",
  ],
  [
    "Get it in writing",
    "We send what we will do, the date and the fixed price. Nothing is owed until you agree to it.",
  ],
  [
    "We do the work",
    "In accounts you own. You see it on a private link before anyone else does.",
  ],
  [
    "It's yours",
    "A review ends with your fix list. A launch ends with a live site, a handover call and 30 days of fixes.",
  ],
]

const COSTS = [
  ["While you try", "Free. The database pauses after a week without use."],
  ["Database, once live", "About $25 a month (Supabase Pro), paid to them."],
  ["Hosting", "Your host's plan. In Lovable, your Lovable plan covers it."],
  ["Email", "Free for small volumes with most email services."],
]

const FAQ = [
  [
    "Which one do I need?",
    `If you or your AI assistant already built it, book the review. If you have the content but no working site, book the launch. If you are not sure, start with the review: its ${REVIEW.price} comes off the launch price if you book within 60 days.`,
  ],
  [
    "Would a ready-made training platform be better?",
    "Often, yes. If you only need to assign courses and see who finished, a platform such as TalentLMS costs less to start and is ready today. Come to us when the site is part of what you sell, or has to look and work like your own.",
  ],
  [
    "What is not included in a launch?",
    "Writing your lessons, more than 10 lessons or two roles, taking payments, video hosting, custom features beyond the parts on this site, and the running costs listed on this page. If you need more, we price it in writing before we start.",
  ],
  [
    "When do I pay?",
    "A review is paid up front. A launch is half to book your place and half at handover.",
  ],
  [
    "What happens after the first three launches?",
    `The price goes up. ${LAUNCH.price} is for the first three, while we learn what launches need. Your price is fixed once we agree it.`,
  ],
  [
    "Can I do all of it myself?",
    "Yes. Every part is open source under the MIT licence, and each one comes with instructions for your AI assistant. Nothing is held back. You pay for our time and judgement, not for the code.",
  ],
  [
    "Where do our records live?",
    "In accounts you own: your own database and your own hosting. You give us access for the work and remove it when we are done.",
  ],
  [
    "Does this make us compliant?",
    "No tool or review can do that on its own. We check that people see only what they should, and we tell you what we tested. It is not a security certificate. Access, retention and policy stay your decisions.",
  ],
  [
    "Can you do this for my clients?",
    "Yes. The licence lets you use the parts for clients, and we can review or launch a client's site for you. Mention it on the call.",
  ],
]

export default function PricingPage() {
  return (
    <div className="flex flex-1 flex-col">
      <DevFeedback name="Pricing.Hero">
        <header className="mx-auto flex w-full max-w-6xl flex-col items-center gap-5 px-4 pt-20 pb-14 text-center md:px-6 md:pt-24">
          <h1 className="font-display text-5xl leading-[0.98] tracking-tight text-balance md:text-7xl">
            Free until it&apos;s real people
          </h1>
          <p className="max-w-xl text-lg text-pretty text-muted-foreground">
            Copy everything and build with sample data for nothing. Pay once if
            you want us to check it, or launch it. No subscription.
          </p>
        </header>
      </DevFeedback>

      <DevFeedback name="Pricing.Plans">
        <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 md:px-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "flex flex-col gap-6 rounded-2xl border bg-card p-6 text-card-foreground md:p-8",
                plan === LAUNCH && "border-2 border-brand"
              )}
            >
              <div className="flex flex-col gap-1">
                <h2 className="font-medium">{plan.name}</h2>
                <p className="font-display text-6xl">{plan.price}</p>
                <p className="text-sm text-muted-foreground">{plan.note}</p>
                <p className="mt-2 text-pretty lg:min-h-12">{plan.blurb}</p>
              </div>
              {plan !== FREE ? (
                <BookButton
                  offer={plan as Offer}
                  from="pricing"
                  variant={plan === LAUNCH ? "default" : "outline"}
                />
              ) : (
                <Button asChild size="lg" variant="outline">
                  <Link href="/components">See all components</Link>
                </Button>
              )}
              <ul className="flex list-none flex-col gap-2.5 p-0 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </DevFeedback>

      <DevFeedback name="Pricing.Steps">
        <Section id="what-happens" title="What happens when you book">
          <ol className="grid list-none gap-10 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(([name, detail], index) => (
              <li key={name} className="flex flex-col gap-2">
                <span
                  aria-hidden="true"
                  className="font-display text-3xl text-brand"
                >
                  {index + 1}
                </span>
                <h3 className="font-semibold">{name}</h3>
                <p className="text-pretty text-muted-foreground">{detail}</p>
              </li>
            ))}
          </ol>
        </Section>
      </DevFeedback>

      <DevFeedback name="Pricing.RunningCosts">
        <Section
          id="running-costs"
          tone="paper"
          title="What it costs to run"
          lede="Your site runs in accounts you own, so you pay those services directly, not us. Estimates; check each provider's current prices."
        >
          <dl className="grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {COSTS.map(([term, detail]) => (
              <div key={term} className="flex flex-col gap-1 bg-background p-6">
                <dt className="font-medium">{term}</dt>
                <dd className="text-sm text-muted-foreground">{detail}</dd>
              </div>
            ))}
          </dl>
        </Section>
      </DevFeedback>

      <DevFeedback name="Pricing.Faq">
        <Section id="faq" title="Fair questions">
          <Accordion type="single" collapsible className="max-w-3xl">
            {FAQ.map(([q, a]) => (
              <AccordionItem key={q} value={q}>
                <AccordionTrigger className="text-base">{q}</AccordionTrigger>
                <AccordionContent className="text-pretty text-muted-foreground">
                  {a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="mt-12 flex flex-col items-start gap-4">
            <p className="max-w-xl text-lg text-pretty">
              Still not sure? Tell us what you are building and we will tell you
              which one fits, even if it is the free one.
            </p>
            <BookButton from="pricing-faq" variant="outline">
              Book a free call
            </BookButton>
          </div>
        </Section>
      </DevFeedback>
    </div>
  )
}
