"use client"

import * as React from "react"

import { trackEvent } from "@/lib/events"
import { bookingUrl, type Offer } from "@/lib/plans"
import { Button } from "@/registry/new-york-v4/ui/button"

export function BookButton({
  offer,
  from,
  children,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "asChild" | "onClick"> & {
  offer?: Offer
  /** The page it sits on, so we can see which one brings buyers. */
  from: string
}) {
  return (
    <Button size="lg" {...props} asChild>
      <a
        href={bookingUrl(offer)}
        target="_blank"
        rel="noreferrer"
        onClick={() =>
          trackEvent({
            name: "book_call",
            properties: { offer: offer?.id ?? "unsure", from },
          })
        }
      >
        {children ?? offer?.cta}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </Button>
  )
}
