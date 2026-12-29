import Link from "next/link"
import { cn } from "cn"

import { OFFERS } from "@/lib/plans"
import { DevFeedback } from "@/components/dev/dev-feedback"
import { BookButton } from "@/components/marketing/book-button"

/** Where free stops: shown after the parts on every page that offers them. */
export function GoingLive({
  from,
  className,
}: {
  from: string
  className?: string
}) {
  return (
    <DevFeedback name="GoingLive">
      <section
        id="going-live"
        aria-labelledby="going-live-title"
        className={cn("scroll-mt-16", className)}
      >
        <h2
          id="going-live-title"
          className="max-w-2xl font-display text-4xl leading-tight text-balance md:text-5xl"
        >
          Free with sample data. Paid help when it&apos;s real people.
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-pretty text-muted-foreground">
          The parts are screens. Before real people use them you need sign-in, a
          database, and proof that nobody can see someone else&apos;s records.
          Do it yourself, or pick one of these.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {OFFERS.map((offer) => (
            <div
              key={offer.id}
              className="flex flex-col items-start gap-5 rounded-2xl border bg-card p-6 text-card-foreground md:p-8"
            >
              <div>
                <h3 className="font-medium">{offer.name}</h3>
                <p className="mt-1 font-display text-5xl">
                  {offer.price}{" "}
                  <span className="font-sans text-sm text-muted-foreground">
                    {offer.note}
                  </span>
                </p>
                <p className="mt-2 text-pretty text-muted-foreground">
                  {offer.blurb}
                </p>
              </div>
              <BookButton
                offer={offer}
                from={from}
                variant="outline"
                className="mt-auto"
              />
            </div>
          ))}
        </div>
        <Link
          href="/pricing"
          className="mt-8 inline-block font-medium underline underline-offset-4"
        >
          See what each one includes
        </Link>
      </section>
    </DevFeedback>
  )
}
